# Test plan (use the practice API)

| # | Start the practice API with | Do this | Expected |
|---|---|---|---|
| 1 | python mock_quotes_api.py | Click New quote 5 times | A new quote each time; the history grows, newest first |
| 2 | python mock_quotes_api.py --fail 1 | Click New quote | A friendly message; the page and the history still work |
| 3 | python mock_quotes_api.py --slow 8 | Click New quote | After about 5 s (your timeout) a friendly message, not a frozen page |
| 4 | python mock_quotes_api.py --repeat | Click New quote 10 times | At most 3 entries in the history: no duplicates |
| 5 | python mock_quotes_api.py --bad-json | Click New quote | A friendly message, no error page |
| 6 | (any) | Stop and restart your Flask app, reload the page | The history is still there |
| 7 | python mock_quotes_api.py | Click New quote 15 times | The history shows only the last 10 |

Write the result of each test in your README (passed, or what you fixed).
