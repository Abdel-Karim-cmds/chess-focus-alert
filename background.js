const countryCache = new Map(); // usernameLower -> ISO code or null

async function fetchPlayerCountry(username) {
  const key = String(username || "").trim().toLowerCase();
  if (!key) return null;
  if (countryCache.has(key)) return countryCache.get(key);

  const res = await fetch(`https://api.chess.com/pub/player/${encodeURIComponent(key)}`);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }

  const data = await res.json();
  const code = data.country ? data.country.split("/").pop().toUpperCase() : null;
  countryCache.set(key, code);
  return code;
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type !== "FETCH_COUNTRY") return;

  fetchPlayerCountry(message.username)
    .then((code) => sendResponse({ ok: true, code }))
    .catch((err) => {
      console.error("Chess Focus Alert background lookup failed:", err);
      sendResponse({ ok: false, code: null });
    });

  return true; // Keep message channel open for async response
});
