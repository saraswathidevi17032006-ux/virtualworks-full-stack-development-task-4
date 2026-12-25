// Calls your Flask API and returns { ok, status, data }. It never throws, so one place handles every error.
async function api(method, url, body) {
  const options = { method, headers: {} };
  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }
  try {
    const res = await fetch(url, options);
    const data = await res.json().catch(() => null);
    return { ok: res.ok, status: res.status, data };
  } catch (err) {
    return { ok: false, status: 0, data: { error: "Cannot reach the server. Is it running?" } };
  }
}

// Picks a readable message from an error reply such as {"error": "..."} or {"errors": {"name": "..."}}.
function errorText(data) {
  if (data && typeof data.error === "string") return data.error;
  if (data && data.errors && typeof data.errors === "object") return Object.values(data.errors).join(" ");
  return "Something went wrong. Please try again.";
}

// Quote Generator page.
const nextButton = document.getElementById("next");
const message = document.getElementById("message");
const historyList = document.getElementById("history");
const quoteBox = document.getElementById("quote");
const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");

function showQuote(quote) {
  if (!quote) return;
  quoteText.textContent = quote.text;
  quoteAuthor.textContent = quote.author;
  quoteBox.hidden = false;
}

function showHistory(quotes) {
  historyList.replaceChildren();
  if (!Array.isArray(quotes)) return;
  for (const quote of quotes) {
    const li = document.createElement("li");
    li.append(document.createTextNode(quote.text));
    const small = document.createElement("small");
    small.textContent = quote.author;
    li.append(small);
    historyList.append(li);
  }
}

async function getQuote() {
  nextButton.disabled = true;
  message.textContent = "";
  message.className = "";
  const result = await api("GET", "/api/quote");
  if (result.ok && result.data) {
    showQuote(result.data.quote);
    showHistory(result.data.history);
  } else {
    message.className = "error";
    message.textContent = errorText(result.data);
    if (result.data && Array.isArray(result.data.history)) {
      showHistory(result.data.history);
    }
  }
  nextButton.disabled = false;
}

async function loadHistory() {
  const result = await api("GET", "/api/history");
  if (result.ok && Array.isArray(result.data)) {
    showHistory(result.data);
  } else if (!result.ok) {
    message.className = "error";
    message.textContent = errorText(result.data);
  }
}

nextButton.addEventListener("click", getQuote);
loadHistory();
