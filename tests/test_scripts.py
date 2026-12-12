"""Tests for the model-layer scripts that run without model access."""
import json
import subprocess
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "services" / "inference"))
import bilge_embed as be  # noqa: E402


def test_validate_data_passes_on_repo():
    r = subprocess.run([sys.executable, "scripts/validate_data.py"], cwd=ROOT, capture_output=True, text=True)
    assert r.returncode == 0, r.stdout + r.stderr


def test_pinned_revision_matches_catalog():
    models = json.loads((ROOT / "data/models/models.json").read_text(encoding="utf-8"))
    emb = next(m for m in models if m["hfId"] == be.MODEL_ID)
    assert emb["revision"] == be.MODEL_REVISION


def test_prompts_match_model_card():
    assert be.STS_PROMPT == "Yönerge: Anlamsal olarak benzer metni getirin\nSorgu: "
    assert be.QUERY_PROMPT == "Yönerge: Bir soru verildiğinde, soruyu yanıtlayan pasajları getirin\nSorgu: "


@pytest.fixture()
def fake_hub(tmp_path, monkeypatch):
    f = tmp_path / "modeling_llama_bidirect.py"
    f.write_text("# remote code\n")
    import huggingface_hub

    monkeypatch.setattr(huggingface_hub, "hf_hub_download", lambda *a, **k: str(f))
    monkeypatch.setattr(be, "REVIEW_FILE", tmp_path / "review.json")
    return f


def test_remote_code_gate_blocks_unreviewed(fake_hub):
    with pytest.raises(be.RemoteCodeNotApproved):
        be.check_remote_code()


def test_remote_code_gate_records_approval_then_allows(fake_hub):
    be.check_remote_code(approve=True, reviewer="Test Reviewer")
    review = json.loads(be.REVIEW_FILE.read_text())
    assert review["approved"][0]["reviewer"] == "Test Reviewer"
    assert review["approved"][0]["revision"] == be.MODEL_REVISION
    be.check_remote_code()  # no exception


def test_remote_code_gate_rejects_changed_file(fake_hub):
    be.check_remote_code(approve=True, reviewer="Test Reviewer")
    fake_hub.write_text("# changed upstream\nimport os\n")
    with pytest.raises(be.RemoteCodeNotApproved):
        be.check_remote_code()


def test_no_results_committed_without_provenance():
    for f in (ROOT / "data/evaluations").glob("*.json"):
        data = json.loads(f.read_text(encoding="utf-8"))
        if data.get("kind") in ("similarity", "search"):
            assert len(data["run"]["revision"]) == 40
            assert data["run"]["ranAt"]


def test_load_model_checks_remote_code_even_offline(fake_hub, monkeypatch):
    """HF_HUB_OFFLINE=1 must not skip the review gate (the cached file is what runs)."""
    monkeypatch.setenv("HF_HUB_OFFLINE", "1")
    with pytest.raises(be.RemoteCodeNotApproved):
        be.load_model("cpu", "float32")
