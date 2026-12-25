# Timeouts and errors with requests

The example calls a DIFFERENT, made-up API (weather), so the method is yours to apply.

```python
import requests

def get_temperature(city):
    try:
        res = requests.get("https://weather.example/api", params={"city": city}, timeout=5)
        res.raise_for_status()          # 4xx and 5xx become an exception
        data = res.json()               # ValueError if the body is not JSON
        temp = data["current"]["temp"]  # KeyError / TypeError if the shape is different
    except requests.Timeout:
        return None, "The weather service is slow right now."
    except (requests.RequestException, ValueError, KeyError, TypeError):
        return None, "The weather service is not available right now."
    return temp, None
```

## The rules
1. Always pass timeout=. Without it, a stuck API can hang your request for minutes.
2. raise_for_status() turns 4xx / 5xx replies into errors you can catch.
3. requests.RequestException covers timeouts, refused connections, DNS failures and bad statuses.
4. A broken body raises ValueError in .json(); a different shape raises KeyError or TypeError.
5. Reply to your page with a friendly message and a status like 502 (the upstream API failed), and keep the
   rest of the page (the history) working.
6. Log the real error for yourself (app.logger.warning) and show the student-friendly one to the visitor.
