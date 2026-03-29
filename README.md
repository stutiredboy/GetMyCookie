# GetMyCookie

A Chrome extension that lets you view, copy, and export cookies for any website.

## Features

- **View Cookies** — Click the extension icon to see all cookies for the current site, including HttpOnly cookies. Each cookie displays its name, value, domain, path, expiration, and flags (Secure, HttpOnly, SameSite).
- **Copy All** — One-click copy of all cookies as an HTTP `Cookie: name=value; ...` header string.
- **Copy Individual** — Click any cookie row to copy its `name=value` to the clipboard.
- **Export to File** — Save cookies to a file with a "Save As" dialog. Supported formats:
  - **Netscape/curl** (default) — Compatible with `curl -b cookie.txt`
  - **JSON** — Structured array of cookie objects
  - **Header String** — HTTP `Cookie` header format
- **Search & Filter** — Real-time filtering by cookie name, value, or domain.
- **Refresh** — Re-fetch cookies without closing the popup.

## Install from ZIP

1. Download `GetMyCookie.zip`
2. Open Chrome and go to `chrome://extensions`
3. Enable **Developer mode** (toggle in the top-right corner)
4. Drag and drop `GetMyCookie.zip` onto the page, or click **Load unpacked** and select the extracted folder

## Install from Source (Developer)

```bash
git clone <repo-url>
cd GetMyCookie
```

1. Open `chrome://extensions` in Chrome
2. Enable **Developer mode**
3. Click **Load unpacked**
4. Select the project root directory (the folder containing `manifest.json`)

## Usage

1. Navigate to any website
2. Click the GetMyCookie icon in the Chrome toolbar
3. All cookies for the current site are displayed
4. Use **Copy All** to copy cookies as a header string
5. Use **Export** to save cookies to a file (default: `cookie.txt`)
6. Use the search bar to filter cookies by name, value, or domain

### Export with curl

```bash
# Export cookies as Netscape format, then use with curl:
curl -b cookie.txt https://example.com
```

## Project Structure

```
manifest.json              # Chrome Manifest V3
popup/
  popup.html               # Extension popup
  popup.js                 # Cookie retrieval, UI logic
  popup.css                # Styles
src/
  formatters.js            # Export formats (Header, JSON, Netscape)
  filter.js                # Search/filter logic
icons/
  icon16.png               # 16x16 toolbar icon
  icon48.png               # 48x48 extensions page icon
  icon128.png              # 128x128 Chrome Web Store icon
tests/
  formatters.test.js       # Unit tests for formatters
  filter.test.js           # Unit tests for filter
```

## Run Tests

```bash
npm install
npm test
```

## Build / Package

To create a distributable `.zip` file that can be installed in Chrome or uploaded to the Chrome Web Store:

```bash
# From the project root directory:
zip -r GetMyCookie.zip manifest.json popup/ src/ icons/ -x "*.DS_Store"
```

This bundles only the runtime files needed by Chrome (no tests, config, or node_modules).

To verify the zip contents:

```bash
unzip -l GetMyCookie.zip
```

### What goes into the package

| Included            | Excluded                  |
|---------------------|---------------------------|
| `manifest.json`     | `node_modules/`           |
| `popup/`            | `tests/`                  |
| `src/`              | `package.json`            |
| `icons/`            | `eslint.config.js`        |
|                     | `jest.config.js`          |
|                     | `.specify/`               |
|                     | `specs/`                  |
|                     | `coverage/`               |

## Permissions

| Permission     | Purpose                                    |
|----------------|--------------------------------------------|
| `cookies`      | Read cookies via `chrome.cookies` API      |
| `downloads`    | Save exported cookie files with "Save As"  |
| `host_permissions: <all_urls>` | Access cookies for any website |

## License

[MIT](LICENSE)
