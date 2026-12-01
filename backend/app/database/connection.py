"""SQLite database connection helper for ORBITRA RESCUE."""

import sqlite3
from pathlib import Path


def get_sqlite_path(database_url: str) -> Path:
    """Extract the filesystem path from a sqlite:/// URL."""
    prefix = "sqlite:///"
    if not database_url.startswith(prefix):
        raise ValueError("Only sqlite:/// database URLs are supported initially.")
    return Path(database_url.removeprefix(prefix))


def get_connection(database_url: str) -> sqlite3.Connection:
    """Open a SQLite connection, ensuring the parent directory exists."""
    db_path = get_sqlite_path(database_url)
    db_path.parent.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(db_path)
    connection.row_factory = sqlite3.Row
    return connection
