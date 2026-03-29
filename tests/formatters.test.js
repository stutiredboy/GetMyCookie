import { toHeaderString, toJSON, toNetscape } from "../src/formatters.js";

const mockCookies = [
  {
    name: "session_id",
    value: "abc123",
    domain: ".example.com",
    path: "/",
    expirationDate: 1743292800,
    secure: true,
    httpOnly: true,
    sameSite: "lax",
    session: false,
    hostOnly: false,
    storeId: "0",
  },
  {
    name: "theme",
    value: "dark",
    domain: "example.com",
    path: "/",
    secure: false,
    httpOnly: false,
    sameSite: "no_restriction",
    session: true,
    hostOnly: true,
    storeId: "0",
  },
];

const specialCharCookie = [
  {
    name: "data",
    value: "hello=world&foo=bar;baz",
    domain: ".test.com",
    path: "/api",
    expirationDate: 1750000000,
    secure: true,
    httpOnly: false,
    sameSite: "strict",
    session: false,
    hostOnly: false,
    storeId: "0",
  },
];

// toHeaderString tests
describe("toHeaderString", () => {
  test("converts cookies to Cookie header format", () => {
    const result = toHeaderString(mockCookies);
    expect(result).toBe("Cookie: session_id=abc123; theme=dark");
  });

  test("returns empty string for empty array", () => {
    expect(toHeaderString([])).toBe("");
  });

  test("returns empty string for null/undefined", () => {
    expect(toHeaderString(null)).toBe("");
    expect(toHeaderString(undefined)).toBe("");
  });

  test("handles single cookie", () => {
    const result = toHeaderString([mockCookies[0]]);
    expect(result).toBe("Cookie: session_id=abc123");
  });

  test("preserves special characters in values", () => {
    const result = toHeaderString(specialCharCookie);
    expect(result).toBe("Cookie: data=hello=world&foo=bar;baz");
  });
});

// toJSON tests
describe("toJSON", () => {
  test("converts cookies to valid JSON array", () => {
    const result = toJSON(mockCookies);
    const parsed = JSON.parse(result);
    expect(parsed).toHaveLength(2);
    expect(parsed[0].name).toBe("session_id");
    expect(parsed[0].value).toBe("abc123");
    expect(parsed[0].domain).toBe(".example.com");
    expect(parsed[0].path).toBe("/");
    expect(parsed[0].expirationDate).toBe(1743292800);
    expect(parsed[0].secure).toBe(true);
    expect(parsed[0].httpOnly).toBe(true);
    expect(parsed[0].sameSite).toBe("lax");
  });

  test("includes only specified fields", () => {
    const result = toJSON(mockCookies);
    const parsed = JSON.parse(result);
    const keys = Object.keys(parsed[0]);
    expect(keys).toEqual([
      "name",
      "value",
      "domain",
      "path",
      "expirationDate",
      "secure",
      "httpOnly",
      "sameSite",
    ]);
  });

  test("sets expirationDate to null for session cookies", () => {
    const result = toJSON([mockCookies[1]]);
    const parsed = JSON.parse(result);
    expect(parsed[0].expirationDate).toBeNull();
  });

  test("returns empty JSON array for empty input", () => {
    expect(toJSON([])).toBe("[]");
    expect(toJSON(null)).toBe("[]");
    expect(toJSON(undefined)).toBe("[]");
  });

  test("handles special characters in values", () => {
    const result = toJSON(specialCharCookie);
    const parsed = JSON.parse(result);
    expect(parsed[0].value).toBe("hello=world&foo=bar;baz");
  });
});

// toNetscape tests
describe("toNetscape", () => {
  test("converts cookies to Netscape format with header", () => {
    const result = toNetscape(mockCookies);
    const lines = result.split("\n");
    expect(lines[0]).toBe("# Netscape HTTP Cookie File");
    expect(lines).toHaveLength(3);
  });

  test("uses tab-separated fields", () => {
    const result = toNetscape([mockCookies[0]]);
    const lines = result.split("\n");
    const fields = lines[1].split("\t");
    expect(fields).toHaveLength(7);
    expect(fields[0]).toBe(".example.com");
    expect(fields[1]).toBe("TRUE");
    expect(fields[2]).toBe("/");
    expect(fields[3]).toBe("TRUE");
    expect(fields[4]).toBe("1743292800");
    expect(fields[5]).toBe("session_id");
    expect(fields[6]).toBe("abc123");
  });

  test("uses TRUE for subdomain cookies (leading dot)", () => {
    const result = toNetscape([mockCookies[0]]);
    const fields = result.split("\n")[1].split("\t");
    expect(fields[1]).toBe("TRUE");
  });

  test("uses FALSE for host-only cookies (no leading dot)", () => {
    const result = toNetscape([mockCookies[1]]);
    const fields = result.split("\n")[1].split("\t");
    expect(fields[0]).toBe("example.com");
    expect(fields[1]).toBe("FALSE");
  });

  test("uses 0 for session cookie expiry", () => {
    const result = toNetscape([mockCookies[1]]);
    const fields = result.split("\n")[1].split("\t");
    expect(fields[4]).toBe("0");
  });

  test("uses FALSE for non-secure cookies", () => {
    const result = toNetscape([mockCookies[1]]);
    const fields = result.split("\n")[1].split("\t");
    expect(fields[3]).toBe("FALSE");
  });

  test("returns only header for empty input", () => {
    expect(toNetscape([])).toBe("# Netscape HTTP Cookie File");
    expect(toNetscape(null)).toBe("# Netscape HTTP Cookie File");
  });

  test("handles special characters in values", () => {
    const result = toNetscape(specialCharCookie);
    const fields = result.split("\n")[1].split("\t");
    expect(fields[6]).toBe("hello=world&foo=bar;baz");
  });
});
