import { toHeaderString, toJSON, toNetscape } from "../src/formatters.js";
import { filterCookies } from "../src/filter.js";

let allCookies = [];
let visibleCookies = [];
let toastTimeout = null;

// --- Init ---

async function init() {
  try {
    const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
    const url = tabs[0]?.url;
    if (!url || (!url.startsWith("http://") && !url.startsWith("https://"))) {
      allCookies = [];
    } else {
      allCookies = await chrome.cookies.getAll({ url });
    }
  } catch {
    allCookies = [];
  }
  visibleCookies = allCookies;
  render();
  bindEvents();
}

// --- Rendering ---

function render() {
  const listEl = document.getElementById("cookie-list");
  const emptyEl = document.getElementById("empty-state");
  const countEl = document.getElementById("cookie-count");

  if (visibleCookies.length === 0) {
    listEl.classList.add("hidden");
    emptyEl.classList.remove("hidden");
    if (allCookies.length > 0) {
      countEl.textContent = `0 of ${allCookies.length} cookies`;
    } else {
      countEl.textContent = "";
    }
    return;
  }

  emptyEl.classList.add("hidden");
  listEl.classList.remove("hidden");

  if (visibleCookies.length < allCookies.length) {
    countEl.textContent = `${visibleCookies.length} of ${allCookies.length} cookies`;
  } else {
    countEl.textContent = `${allCookies.length} cookies`;
  }

  listEl.innerHTML = "";
  for (const cookie of visibleCookies) {
    listEl.appendChild(createCookieRow(cookie));
  }
}

function createCookieRow(cookie) {
  const row = document.createElement("div");
  row.className = "cookie-row";
  row.tabIndex = 0;

  const nameEl = document.createElement("div");
  nameEl.className = "cookie-name";
  nameEl.textContent = cookie.name;

  const valueEl = document.createElement("div");
  valueEl.className = "cookie-value";
  const fullValue = cookie.value;
  const truncated = fullValue.length > 50;
  valueEl.textContent = truncated ? fullValue.slice(0, 50) + "..." : fullValue;

  if (truncated) {
    const toggle = document.createElement("button");
    toggle.className = "show-full-toggle";
    toggle.textContent = "show full";
    let expanded = false;
    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      expanded = !expanded;
      if (expanded) {
        valueEl.textContent = fullValue;
        valueEl.classList.add("cookie-value-full");
        toggle.textContent = "show less";
      } else {
        valueEl.textContent = fullValue.slice(0, 50) + "...";
        valueEl.classList.remove("cookie-value-full");
        toggle.textContent = "show full";
      }
      valueEl.appendChild(toggle);
    });
    valueEl.appendChild(toggle);
  }

  const metaEl = document.createElement("div");
  metaEl.className = "cookie-meta";
  metaEl.innerHTML = `<span>${cookie.domain}</span>` +
    `<span>${cookie.path}</span>` +
    `<span>${formatExpiration(cookie)}</span>`;

  const flagsEl = document.createElement("div");
  flagsEl.className = "cookie-flags";
  if (cookie.secure) {
    flagsEl.appendChild(createBadge("Secure", "flag-secure"));
  }
  if (cookie.httpOnly) {
    flagsEl.appendChild(createBadge("HttpOnly", "flag-httponly"));
  }
  if (cookie.sameSite && cookie.sameSite !== "no_restriction") {
    flagsEl.appendChild(
      createBadge(`SameSite=${cookie.sameSite}`, "flag-samesite")
    );
  }

  row.appendChild(nameEl);
  row.appendChild(valueEl);
  row.appendChild(metaEl);
  if (flagsEl.children.length > 0) {
    row.appendChild(flagsEl);
  }

  row.addEventListener("click", () => {
    copyToClipboard(`${cookie.name}=${cookie.value}`, `Copied "${cookie.name}"`);
  });

  row.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      copyToClipboard(`${cookie.name}=${cookie.value}`, `Copied "${cookie.name}"`);
    }
  });

  return row;
}

function createBadge(text, className) {
  const badge = document.createElement("span");
  badge.className = `flag-badge ${className}`;
  badge.textContent = text;
  return badge;
}

function formatExpiration(cookie) {
  if (cookie.session || !cookie.expirationDate) {
    return "Session";
  }
  const date = new Date(cookie.expirationDate * 1000);
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// --- Actions ---

async function copyToClipboard(text, message) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(message || "Copied to clipboard");
  } catch {
    showToast("Failed to copy");
  }
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  if (toastTimeout) {
    clearTimeout(toastTimeout);
  }
  toastTimeout = setTimeout(() => {
    toast.classList.add("hidden");
  }, 1500);
}

function getFormattedExport(format) {
  const cookies = visibleCookies;
  switch (format) {
    case "json":
      return toJSON(cookies);
    case "netscape":
      return toNetscape(cookies);
    case "header-string":
    default:
      return toHeaderString(cookies);
  }
}

const FORMAT_LABELS = {
  "header-string": "Header String",
  json: "JSON",
  netscape: "Netscape/curl",
};

const FORMAT_FILENAMES = {
  "header-string": "cookie.txt",
  json: "cookie.json",
  netscape: "cookie.txt",
};

// --- Event Binding ---

function bindEvents() {
  document.getElementById("copy-all-btn").addEventListener("click", () => {
    const text = toHeaderString(visibleCookies);
    if (!text) {
      showToast("No cookies to copy");
      return;
    }
    copyToClipboard(text, "Copied all cookies as header string");
  });

  document.getElementById("export-btn").addEventListener("click", async () => {
    const format = document.getElementById("export-format").value;
    const text = getFormattedExport(format);
    if (!text || text === "[]" || text === "# Netscape HTTP Cookie File") {
      showToast("No cookies to export");
      return;
    }
    const filename = FORMAT_FILENAMES[format] || "cookie.txt";
    try {
      const blob = new Blob([text], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      await chrome.downloads.download({ url, filename, saveAs: true });
      showToast(`Saved as ${filename}`);
    } catch {
      showToast("Export cancelled or failed");
    }
  });

  document.getElementById("refresh-btn").addEventListener("click", () => {
    const searchInput = document.getElementById("search-input");
    searchInput.value = "";
    init();
  });

  document.getElementById("search-input").addEventListener("input", (e) => {
    const query = e.target.value;
    visibleCookies = filterCookies(allCookies, query);
    render();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      window.close();
    }
  });
}

// --- Start ---

document.addEventListener("DOMContentLoaded", init);
