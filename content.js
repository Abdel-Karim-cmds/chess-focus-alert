const DEFAULTS = {
  enabled: true,
  countryCode: "",
  countryCodes: null,
  customMessage: "Matched with {opponent} ({country}) — stay focused on the clock!"
};

let settings = {
  enabled: DEFAULTS.enabled,
  countryCodes: new Set(),
  customMessage: DEFAULTS.customMessage
};
let lastHandledOpponent = null;
let inFlightOpponent = null;
const countryCache = new Map(); // usernameLower -> ISO code or null

const OPPONENT_SELECTORS = [
  '#board-layout-player-top [data-test-element="user-tagline-username"]',
  "#board-layout-player-top .cc-user-username-component",
  "#board-layout-player-top .user-username-component",
  '#board-layout-player-top a[href*="/member/"]',
  '.player-top [data-test-element="user-tagline-username"]',
  ".player-top .cc-user-username-component",
  ".player-top .user-username-component",
  '.player-top a[href*="/member/"]'
];

function normalizeCountryCodes(countryCodes, legacyCountryCode = "") {
  const list = Array.isArray(countryCodes)
    ? countryCodes
    : legacyCountryCode
      ? [legacyCountryCode]
      : [];

  return new Set(
    list
      .map((code) => String(code || "").trim().toUpperCase())
      .filter(Boolean)
  );
}

function loadSettings() {
  chrome.storage.sync.get(DEFAULTS, (stored) => {
    settings = {
      enabled: Boolean(stored.enabled),
      countryCodes: normalizeCountryCodes(stored.countryCodes, stored.countryCode),
      customMessage: stored.customMessage || DEFAULTS.customMessage
    };
    handleDomMutation();
  });
}

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName !== "sync") return;
  let shouldRecheck = false;

  if (changes.enabled) {
    settings.enabled = Boolean(changes.enabled.newValue);
    shouldRecheck = true;
  }
  if (changes.countryCodes || changes.countryCode) {
    const nextCodes = changes.countryCodes
      ? changes.countryCodes.newValue
      : [...settings.countryCodes];
    const legacyCode = changes.countryCode ? changes.countryCode.newValue : "";
    settings.countryCodes = normalizeCountryCodes(nextCodes, legacyCode);
    lastHandledOpponent = null;
    shouldRecheck = true;
  }
  if (changes.customMessage) {
    settings.customMessage = changes.customMessage.newValue || DEFAULTS.customMessage;
  }

  if (shouldRecheck) {
    handleDomMutation();
  }
});

function formatMessage(template, opponent, countryCode) {
  return template
    .replaceAll("{opponent}", opponent)
    .replaceAll("{country}", countryCode);
}

function showFocusBanner(opponentName, countryCode) {
  document.getElementById("chessFocusBanner")?.remove();

  const banner = document.createElement("div");
  banner.id = "chessFocusBanner";

  const text = document.createElement("span");
  text.textContent = formatMessage(settings.customMessage, opponentName, countryCode);

  const closeBtn = document.createElement("button");
  closeBtn.id = "closeFocusBanner";
  closeBtn.type = "button";
  closeBtn.title = "Dismiss";
  closeBtn.textContent = "×";
  closeBtn.addEventListener("click", () => banner.remove());

  banner.append(text, closeBtn);
  document.body.appendChild(banner);

  setTimeout(() => banner.remove(), 8000);
}

async function fetchCountryCode(username) {
  const key = username.toLowerCase();
  if (countryCache.has(key)) return countryCache.get(key);

  try {
    const response = await chrome.runtime.sendMessage({
      type: "FETCH_COUNTRY",
      username: key
    });
    if (response?.ok) {
      countryCache.set(key, response.code);
      return response.code;
    }
  } catch (err) {
    console.warn("Chess Focus Alert background lookup unavailable, falling back:", err);
  }

  try {
    const res = await fetch(`https://api.chess.com/pub/player/${encodeURIComponent(key)}`);
    if (!res.ok) return null;
    const data = await res.json();
    const code = data.country ? data.country.split("/").pop().toUpperCase() : null;
    countryCache.set(key, code);
    return code;
  } catch (err) {
    console.error("Chess Focus Alert lookup failed:", err);
    return null;
  }
}

function getOpponentUsername() {
  for (const selector of OPPONENT_SELECTORS) {
    const el = document.querySelector(selector);
    if (!el) continue;

    const text = el.textContent?.trim();
    if (text && text !== "Opponent") return text;

    const href = el.getAttribute("href");
    const match = href?.match(/\/member\/([^/?#]+)/i);
    if (match?.[1]) return decodeURIComponent(match[1]);
  }
  return null;
}

async function handleDomMutation() {
  if (!settings.enabled || settings.countryCodes.size === 0) return;

  const opponent = getOpponentUsername();
  if (!opponent) {
    lastHandledOpponent = null;
    return;
  }

  if (opponent === lastHandledOpponent || opponent === inFlightOpponent) return;

  inFlightOpponent = opponent;
  try {
    const code = await fetchCountryCode(opponent);
    if (inFlightOpponent !== opponent) return;

    if (code !== null) {
      lastHandledOpponent = opponent;
      if (settings.countryCodes.has(code)) {
        showFocusBanner(opponent, code);
      }
    }
  } finally {
    if (inFlightOpponent === opponent) {
      inFlightOpponent = null;
    }
  }
}

loadSettings();

const observer = new MutationObserver(() => {
  handleDomMutation();
});

observer.observe(document.body, { childList: true, subtree: true });
