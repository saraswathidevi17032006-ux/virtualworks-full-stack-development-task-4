VirtualWorks Full Stack Development internship
Task 4: Quote Generator with History
============================================================

A starter project, a practice quotes API that can fail on purpose, notes on the real API,
and guides to timeouts and duplicate-free saving.

WHAT IS INSIDE
--------------
- README_template.md
    A README to fill, with the API table, your test results and a screenshot.
- api_notes.md
    What the DummyJSON random quote endpoint returns, how to point your app at the practice
    API, and two other free quote APIs.
- mock_quotes_api.py
    A practice quotes API on your own computer (no internet needed) that can also fail,
    answer slowly, repeat quotes or send broken JSON on purpose.
- no_duplicates.md
    Stopping duplicates in the database itself with a UNIQUE constraint and INSERT OR IGNORE
    (example: saved links).
- starter/
    A Flask starter with fetch_quote(), save_quote() and the routes to complete; the quotes
    API address is read from QUOTES_API so you can switch to the practice API.
- test_plan.md
    Seven tests to run with the practice API: normal, failing, slow, repeating, broken JSON,
    restart, and the history limit.
- timeouts_and_errors.md
    Calling an API from Flask with requests: timeouts, the four errors to catch, and a
    friendly reply (example: a weather API).

USEFUL LINKS
------------
- DummyJSON quotes: https://dummyjson.com/docs/quotes
- Requests: timeouts: https://requests.readthedocs.io/en/latest/user/advanced/#timeouts

HOW TO USE THESE FILES
----------------------
1. Start the practice API: python mock_quotes_api.py  (it runs on port 5055).
2. Point the starter at it (see api_notes.md), complete the TODOs and run the app.
3. Work through test_plan.md with the practice API modes (--fail, --slow, --repeat, --bad-
   json).
4. Switch back to the real API, then fill the README and add a screenshot.

GOOD TO KNOW
------------
- The browser talks only to your Flask server; only the server calls the quotes API.

These files were made by VirtualWorks for internship practice. You may use them in this
task and show your finished work in your portfolio.
