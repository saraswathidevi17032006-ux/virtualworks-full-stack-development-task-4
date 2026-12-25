# No duplicates: let the database refuse them

The example is a DIFFERENT feature (saved links), so the method is yours to apply.

```sql
CREATE TABLE IF NOT EXISTS links (
    id INTEGER PRIMARY KEY,
    url TEXT NOT NULL,
    title TEXT NOT NULL,
    saved_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (url, title)
);
```
```python
cur = conn.execute("INSERT OR IGNORE INTO links (url, title) VALUES (?, ?)", (url, title))
added = cur.rowcount == 1       # 0 means it was already there
```

## Why not check first in Python?
"SELECT ... then INSERT if not found" can still save two copies when two requests arrive together (the same
problem as lost votes). The UNIQUE constraint is checked inside the database, so it always holds.

## Already have a table without UNIQUE?
CREATE TABLE IF NOT EXISTS will not change an existing table. Delete the .db file (you lose the test data) or
create a unique index: CREATE UNIQUE INDEX IF NOT EXISTS idx_links ON links (url, title);
