# Quotes API notes

## DummyJSON random quote
GET https://dummyjson.com/quotes/random returns one quote as JSON:

    {"id": 12, "quote": "...", "author": "..."}

Map it to your own names: text = data["quote"], author = data["author"]. Read the fields with .get() and
treat a missing or empty field as a failure (your error message), not as a crash.

## Practice API (no internet, and it can fail on purpose)
1. In one terminal: python mock_quotes_api.py   (add --fail 0.5, --slow 8, --repeat or --bad-json)
2. In another terminal, start your app with QUOTES_API pointing at it:
       PowerShell:     $env:QUOTES_API = "http://127.0.0.1:5055/quotes/random"; .venv\Scripts\python app.py
       macOS / Linux:  QUOTES_API=http://127.0.0.1:5055/quotes/random .venv/bin/python app.py
3. When you are done, open a new terminal (or remove the variable) to go back to the real API.

## Why call the API from Flask, not from the browser?
- One place for the timeout, the error handling and the saving.
- The browser never needs the other site's address, keys or CORS permission.
- You can switch APIs without changing the page.

## Other free quote APIs (check their terms before using)
- ZenQuotes: https://zenquotes.io/ (has request limits)
- Quotable: https://github.com/lukePeavey/quotable (community project; availability varies)
