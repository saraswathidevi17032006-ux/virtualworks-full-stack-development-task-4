# Quote Generator with History

A Flask and SQLite web app that fetches random quotes on the server from an external API, stores unique quotes in a local database, and displays the current quote alongside the last 10 saved quotes. Built for learners and visitors who want a fast, reliable quote feed that keeps working even when the upstream quote service fails or times out.

![Screenshot](screenshot.png)
<!-- Run the app locally, open http://127.0.0.1:5000, and save a screenshot as screenshot.png in this folder. -->

## Built with
Python, Flask, SQLite, HTML, CSS, JavaScript (`fetch`)

## Run it on your computer
Requirements: Python 3.10 or newer.

Windows (PowerShell):
```
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python app.py
```
macOS / Linux:
```
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python app.py
```
Open http://127.0.0.1:5000

## API
| Method | Path | What it does |
|---|---|---|
| GET | `/api/quote` | Fetch a new quote, save it, return it with the last 10 |
| GET | `/api/history` | The last 10 saved quotes |

## How I tested it
Tested with `mock_quotes_api.py` (via `QUOTES_API=http://127.0.0.1:5055/quotes/random`) and the live DummyJSON endpoint:

1. **Normal mode (`python mock_quotes_api.py`)**: Passed — 5 requests fetched quotes and returned the history ordered newest-first.
2. **Failing API (`--fail 1`)**: Passed — `/api/quote` returned HTTP 502 with a friendly error message and preserved the existing history list.
3. **Slow API (`--slow 8`)**: Passed — timed out after ~5.03 s (`TIMEOUT_SECONDS = 5`) and returned HTTP 502 with a friendly timeout message instead of hanging.
4. **Repeating quotes (`--repeat`)**: Passed — 10 requests resulted in 3 unique entries in `history` (no duplicates, enforced by `UNIQUE (text, author)` and `INSERT OR IGNORE`).
5. **Broken JSON (`--bad-json`)**: Passed — returned HTTP 502 with a friendly error message and no server crash.
6. **Restart persistence**: Passed — restarting the Flask server preserved all previously saved quotes in `quotes.db`.
7. **History limit**: Passed — after fetching 15+ unique quotes, `/api/history` returned only the last 10 quotes, newest first.
8. **Live DummyJSON API**: Passed — `/api/quote` fetched a quote from `https://dummyjson.com/quotes/random`, saved it to SQLite, and returned it with `history`.

## Project structure
```
app.py            Flask server, SQLite persistence, and API routes
static/           index.html, app.js, style.css
```

## What I learned
- Calling external APIs from the Flask backend centralizes timeouts, error handling, and database persistence while keeping the frontend simple.
- Setting a `timeout` on `requests.get()`, calling `raise_for_status()`, and catching `requests.Timeout`, `requests.RequestException`, and `ValueError` prevents hangs and crashes on bad responses.
- Enforcing `UNIQUE (text, author)` in SQLite with `INSERT OR IGNORE` prevents duplicate quotes atomically in the database.

## Credits
- Starter project, guides, and practice API (`mock_quotes_api.py`) by VirtualWorks
- Live quotes API: [DummyJSON Quotes](https://dummyjson.com/docs/quotes)
