import sys
import unittest
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import dependency_merge as policy


def change(path, before, after):
    return dict(filename=path, status="modified", patch=f"-{before}\n+{after}",
                additions=1, deletions=1)


class DependencyPolicy(unittest.TestCase):
    def setUp(self):
        self.file = change(policy.PYTHON, "numpy>=2.5.5", "numpy>=2.6.0")
        self.event = dict(repository=dict(id=1, private=False, owner=dict(login="owner")),
                          workflow_run=dict(id=7, head_sha="abc", head_branch="dependabot/pip/group",
                                            head_repository=dict(id=1), event="pull_request",
                                            path=".github/workflows/ci.yml", conclusion="success"))
        self.jobs = [dict(name=name, conclusion="success") for name in ("web", "data-and-python")]
        self.pr = dict(user=dict(login="dependabot[bot]"), head=dict(repo=dict(id=1), sha="abc"),
                       base=dict(ref="main"), commits=1, state="open", draft=False,
                       mergeable_state="clean", changed_files=1)
        self.commit = dict(author=self.pr["user"], commit=dict(verification=dict(verified=True)))

    def check(self):
        responses = [dict(jobs=self.jobs), [dict(number=42)], self.pr, self.commit, [self.file]]
        with patch.object(policy, "api", side_effect=responses):
            return policy.ready(self.event)

    def test_minor(self):
        self.assertEqual(self.check(), ("pulls/42", "abc"))

    def test_web_patch(self):
        self.assertTrue(policy.eligible([change(policy.WEB, '    "next": "16.5.1",',
                                                '    "next": "16.5.3",'),
                                        dict(filename=policy.LOCK, status="modified")]))

    def test_mixed_major(self):
        self.file.update(patch="-numpy>=2.5.5\n-pytest>=9\n+numpy>=2.6.0\n+pytest>=10",
                         additions=2, deletions=2)
        self.assertIsNone(self.check())

    def test_actions(self):
        line = "      - uses: actions/checkout@v"
        path = ".github/workflows/ci.yml"
        self.assertTrue(policy.eligible([change(path, line+"7.1", line+"7.2")]))
        self.assertFalse(policy.eligible([change(path, line+"7", line+"8")]))
        self.assertFalse(policy.eligible([change(path, line+"7", "      - run: echo unsafe")]))

    def test_unsigned(self):
        self.commit["commit"]["verification"]["verified"] = False
        self.assertIsNone(self.check())

    def test_stale_result(self):
        self.pr["head"]["sha"] = "new"
        self.assertIsNone(self.check())

    def test_skipped_job(self):
        self.jobs[0]["conclusion"] = "skipped"
        self.assertIsNone(self.check())

    def test_failed_ci(self):
        self.event["workflow_run"]["conclusion"] = "failure"
        self.assertIsNone(self.check())

    def test_private(self):
        self.event["repository"]["private"] = True
        self.assertIsNone(self.check())

    def test_manual_or_modified(self):
        self.pr["commits"] = 2
        self.assertIsNone(self.check())
        self.pr.update(commits=1, user=dict(login="other"))
        self.assertIsNone(self.check())

    def test_unrelated_or_missing_diff(self):
        self.file["filename"] = "app.py"
        self.assertIsNone(self.check())
        self.file.update(filename=policy.PYTHON, patch="")
        self.assertIsNone(self.check())

    def test_web_major_versions_stay_open(self):
        for package, old, new in (("typescript", "5", "7"), ("@types/node", "24.19.5", "26.6.12")):
            with self.subTest(package=package):
                line = f'    "{package}": "^'
                self.assertFalse(policy.eligible([
                    change(policy.WEB, line + old + '",', line + new + '",'),
                    dict(filename=policy.LOCK, status="modified"),
                ]))
