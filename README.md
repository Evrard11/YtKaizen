# YtKaizen — Chrome extension scaffold

Quick steps to load the extension locally:

1. Open `chrome://extensions` in Chrome (or `edge://extensions` in Edge).
2. Enable "Developer mode" (top-right).
3. Click "Load unpacked" and select the folder:

   - /Users/Evrard/Documents/Chrome extension/YtKaizen

Usage:
- Click the extension icon to open the popup.
- "Highlight page" briefly outlines the current page.
- "Get page title" returns the page title and shows it in the popup.

Files created:
- manifest.json — extension manifest (MV3)
- popup.html / popup.js — UI and messaging
- content.js — page-side script
- background.js — service worker placeholder
