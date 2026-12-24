"""Merge only signed Dependabot updates tested by CI. Never execute PR code here."""
import json
import os
import re
import subprocess
from pathlib import Path
from urllib.parse import urlencode

WEB = "web/package.json"
LOCK = "web/package-lock.json"
PYTHON = "services/inference/requirements.txt"
VERSION = r"(\d+(?:\.\d+){0,2})"
RULES = {
    WEB: r'( +"[\w@./-]+": "[~^]?)' + VERSION + r'(",?)',
    PYTHON: r'([\w.-]+>=)' + VERSION + r'((?:,<\d+(?:\.\d+)*)?(?: +#.*)?)',
    "actions": r'( +-? *uses: [\w./-]+@v)' + VERSION + r'()',
}


def version(value):
    parts = list(map(int, value.split(".")))
    return parts + [0] * (3 - len(parts))


def eligible(files):
    paths = {f["filename"] for f in files}
    if paths in ({WEB}, {WEB, LOCK}):
        kind = WEB
    elif paths == {PYTHON}:
        kind = PYTHON
    elif paths and all(re.fullmatch(r"\.github/workflows/[\w-]+\.ya?ml", p) for p in paths):
        kind = "actions"
    else:
        return False
    for f in files:
        if f["status"] != "modified":
            return False
        if f["filename"] == LOCK:
            continue
        lines = f.get("patch", "").splitlines()
        old = [line[1:] for line in lines if line.startswith("-")]
        new = [line[1:] for line in lines if line.startswith("+")]
        if not old or len(old) != len(new) or len(old) != f["deletions"] or len(new) != f["additions"]:
            return False
        for before, after in zip(old, new):
            a, b = (re.fullmatch(RULES[kind], line) for line in (before, after))
            if not a or not b or a[1] != b[1] or a[3] != b[3]:
                return False
            x, y = version(a[2]), version(b[2])
            if x[0] != y[0] or y <= x:
                return False
    return True


def api(path, **fields):
    args = ["gh", "api", "repos/" + os.environ["GITHUB_REPOSITORY"] + "/" + path]
    if fields:
        args += ["--method", "PUT"]
        for key, value in fields.items():
            args += ["-f", f"{key}={value}"]
    return json.loads(subprocess.check_output(args))


def ready(event):
    run = event["workflow_run"]
    repo = event["repository"]
    sha = run["head_sha"]
    branch = run["head_branch"]
    if (repo["private"] or run["event"] != "pull_request" or run["conclusion"] != "success"
            or run["path"] != ".github/workflows/ci.yml"
            or run["head_repository"]["id"] != repo["id"] or not branch.startswith("dependabot/")):
        return None
    jobs = api(f"actions/runs/{run['id']}/jobs?filter=latest")["jobs"]
    if not {"web", "data-and-python"} <= {j["name"] for j in jobs if j["conclusion"] == "success"}:
        return None
    query = urlencode(dict(state="open", base="main", head=repo["owner"]["login"] + ":" + branch))
    prs = api("pulls?" + query)
    if len(prs) != 1:
        return None
    path = "pulls/" + str(prs[0]["number"])
    pr = api(path)
    if (pr["user"]["login"] != "dependabot[bot]" or pr["head"]["repo"]["id"] != repo["id"]
            or pr["head"]["sha"] != sha or pr["base"]["ref"] != "main"
            or pr["draft"] or pr["state"] != "open" or pr["commits"] != 1
            or pr["mergeable_state"] != "clean"):
        return None
    commit = api("commits/" + sha)
    if ((commit.get("author") or {}).get("login") != "dependabot[bot]"
            or not commit["commit"]["verification"]["verified"]):
        return None
    files = api(path + "/files?per_page=100")
    if len(files) != pr["changed_files"] or not eligible(files):
        return None
    return path, sha


if __name__ == "__main__":
    target = ready(json.loads(Path(os.environ["GITHUB_EVENT_PATH"]).read_text()))
    if target:
        path, sha = target
        result = api(path + "/merge", sha=sha, merge_method="merge",
                     commit_title="Merge tested dependency update #" + path.split("/")[-1],
                     commit_message=" ")
        if not result["merged"]:
            raise SystemExit("GitHub declined the merge")
        print("Merged", path)
    else:
        print("No eligible update. Leaving the pull request unchanged.")
