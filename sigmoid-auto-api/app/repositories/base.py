import json
from abc import ABC, abstractmethod
from pathlib import Path
from typing import Any, Dict, List, Union


class JsonBaseRepository(ABC):
    """Abstract base for all JSON-backed repositories.

    Subclasses must implement :py:attr:`_data_file` (path relative to this
    file's parent directory, e.g. ``"../data/services.json"``).

    The first call to :py:meth:`_load` reads the file from disk and caches
    the parsed result in ``self._cache``.  Subsequent calls return the cached
    value, so the file is read at most once per process lifetime.  To swap
    the data source in the future, replace the entire repository implementation
    — the service and router layers remain unchanged.
    """

    _data_file: str  # relative path from this file to the JSON data file

    def __init__(self) -> None:
        self._cache: Union[List[Any], Dict[str, Any], None] = None

    def _load(self) -> Union[List[Any], Dict[str, Any]]:
        """Return cached JSON data, loading from disk on first access."""
        if self._cache is None:
            data_path = Path(__file__).parent / self._data_file
            with data_path.open("r", encoding="utf-8") as fh:
                self._cache = json.load(fh)
        return self._cache
