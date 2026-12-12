import json
import threading
import uuid
from pathlib import Path
from typing import Any, Dict, List

_FILE_LOCK = threading.Lock()


def append_jsonl(path: Path, record: Dict[str, Any]) -> None:
    """Append a single JSON record as a line in a thread-safe manner."""
    path.parent.mkdir(parents=True, exist_ok=True)
    line = json.dumps(record, ensure_ascii=False)
    with _FILE_LOCK:
        with path.open("a", encoding="utf-8") as fh:
            fh.write(line + "\n")


def read_jsonl(path: Path) -> List[Dict[str, Any]]:
    """Read all JSON lines from disk; returns an empty list if missing."""
    if not path.exists():
        return []
    with _FILE_LOCK:
        with path.open("r", encoding="utf-8") as fh:
            return [json.loads(line) for line in fh if line.strip()]


def save_upload(directory: Path, original_filename: str, content: bytes) -> str:
    """Persist an uploaded binary file under a generated UUID filename."""
    directory.mkdir(parents=True, exist_ok=True)
    suffix = Path(original_filename).suffix.lower()
    safe_name = f"{uuid.uuid4().hex}{suffix}"
    target = directory / safe_name
    target.write_bytes(content)
    return str(target)
