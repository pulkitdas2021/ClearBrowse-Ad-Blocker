# ClearBrowse Ad Blocker

A lightweight Chrome extension using Manifest V3's `declarativeNetRequest` API. It blocks network requests to a small, bundled list of common advertising and tracking domains. The rules run locally in Chrome; this extension does not collect browsing data.

## Install in Chrome

1. Open `chrome://extensions`.
2. Turn on **Developer mode**.
3. Select **Load unpacked** and choose this `ad-blocker-extension` folder.
4. Open the extension popup to turn protection on or off.

The ruleset is enabled by default. This is a basic starter blocker, not a replacement for a regularly updated filter list; some ads may remain, and blocking these domains can affect services that rely on them.

If the popup reports that the extension API is unavailable, make sure you loaded the folder through `chrome://extensions` and opened the popup from the extension icon, then reload the extension on that page.
