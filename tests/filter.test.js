import { filterCookies } from "../src/filter.js";

const mockCookies = [
  {
    name: "session_id",
    value: "abc123",
    domain: ".example.com",
    path: "/",
  },
  {
    name: "theme",
    value: "dark",
    domain: "example.com",
    path: "/",
  },
  {
    name: "tracking",
    value: "xyz789",
    domain: ".analytics.io",
    path: "/",
  },
  {
    name: "debug_mode",
    value: "true",
    domain: ".example.com",
    path: "/api",
  },
];

describe("filterCookies", () => {
  test("returns all cookies when query is empty", () => {
    expect(filterCookies(mockCookies, "")).toEqual(mockCookies);
    expect(filterCookies(mockCookies, "  ")).toEqual(mockCookies);
  });

  test("returns all cookies when query is null/undefined", () => {
    expect(filterCookies(mockCookies, null)).toEqual(mockCookies);
    expect(filterCookies(mockCookies, undefined)).toEqual(mockCookies);
  });

  test("filters by cookie name", () => {
    const result = filterCookies(mockCookies, "session");
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe("session_id");
  });

  test("filters by cookie value", () => {
    const result = filterCookies(mockCookies, "dark");
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe("theme");
  });

  test("filters by cookie domain", () => {
    const result = filterCookies(mockCookies, "analytics");
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe("tracking");
  });

  test("is case-insensitive", () => {
    expect(filterCookies(mockCookies, "SESSION")).toHaveLength(1);
    expect(filterCookies(mockCookies, "EXAMPLE")).toHaveLength(3);
    expect(filterCookies(mockCookies, "Dark")).toHaveLength(1);
  });

  test("returns empty array when no matches", () => {
    const result = filterCookies(mockCookies, "nonexistent");
    expect(result).toEqual([]);
  });

  test("matches across multiple fields", () => {
    const result = filterCookies(mockCookies, "example");
    expect(result).toHaveLength(3);
  });

  test("returns empty array for null cookies input", () => {
    expect(filterCookies(null, "test")).toEqual([]);
    expect(filterCookies(undefined, "test")).toEqual([]);
  });

  test("handles empty cookies array", () => {
    expect(filterCookies([], "test")).toEqual([]);
  });
});
