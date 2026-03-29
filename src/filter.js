/**
 * Filters cookies by matching query against name, value, or domain.
 * Case-insensitive substring match.
 *
 * @param {Array} cookies - Array of chrome.cookies.Cookie objects
 * @param {string} query - Search query string
 * @returns {Array} Filtered array of cookies
 */
export function filterCookies(cookies, query) {
  if (!cookies) {
    return [];
  }
  if (!query || query.trim() === "") {
    return cookies;
  }
  const lowerQuery = query.toLowerCase();
  return cookies.filter(
    (c) =>
      c.name.toLowerCase().includes(lowerQuery) ||
      c.value.toLowerCase().includes(lowerQuery) ||
      c.domain.toLowerCase().includes(lowerQuery)
  );
}
