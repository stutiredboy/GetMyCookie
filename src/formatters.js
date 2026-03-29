/**
 * Converts an array of cookies to an HTTP Cookie header string.
 * Format: Cookie: name1=value1; name2=value2
 *
 * @param {Array} cookies - Array of chrome.cookies.Cookie objects
 * @returns {string} HTTP Cookie header string
 */
export function toHeaderString(cookies) {
  if (!cookies || cookies.length === 0) {
    return "";
  }
  const pairs = cookies.map((c) => `${c.name}=${c.value}`);
  return `Cookie: ${pairs.join("; ")}`;
}

/**
 * Converts an array of cookies to a pretty-printed JSON string.
 * Includes name, value, domain, path, expirationDate, secure, httpOnly, sameSite.
 *
 * @param {Array} cookies - Array of chrome.cookies.Cookie objects
 * @returns {string} Pretty-printed JSON array string
 */
export function toJSON(cookies) {
  if (!cookies || cookies.length === 0) {
    return "[]";
  }
  const cleaned = cookies.map((c) => ({
    name: c.name,
    value: c.value,
    domain: c.domain,
    path: c.path,
    expirationDate: c.expirationDate ?? null,
    secure: c.secure,
    httpOnly: c.httpOnly,
    sameSite: c.sameSite,
  }));
  return JSON.stringify(cleaned, null, 2);
}

/**
 * Converts an array of cookies to Netscape/curl cookie file format.
 * 7 tab-separated fields per line, compatible with curl --cookie.
 *
 * @param {Array} cookies - Array of chrome.cookies.Cookie objects
 * @returns {string} Netscape cookie file content
 */
export function toNetscape(cookies) {
  const header = "# Netscape HTTP Cookie File";
  if (!cookies || cookies.length === 0) {
    return header;
  }
  const lines = cookies.map((c) => {
    const domain = c.domain;
    const includeSubdomains = domain.startsWith(".") ? "TRUE" : "FALSE";
    const path = c.path;
    const secure = c.secure ? "TRUE" : "FALSE";
    const expiry = c.expirationDate ? Math.floor(c.expirationDate) : 0;
    return `${domain}\t${includeSubdomains}\t${path}\t${secure}\t${expiry}\t${c.name}\t${c.value}`;
  });
  return [header, ...lines].join("\n");
}
