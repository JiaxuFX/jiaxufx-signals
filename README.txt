JiaxuFX V2.9 — PRECISION GOLD SIGNALS

PACKAGE CONTENTS
- index.html: complete V2.9 app (logo and target sticker image data embedded)
- manifest.webmanifest + sw.js: optional installable PWA support when hosted over HTTPS
- icon-*.png: home-screen / browser icons
- stickers/*.webp: custom TP1, TP2, TP3 and SL sticker files used by the Telegram sendSticker API

INSTALL / UPDATE
1. Keep all package files together in one folder.
2. Upload the contents of this folder to the same HTTPS website location used for your current JiaxuFX app, replacing the old app files.
3. Open the new index.html URL, refresh it, and if the old app remains cached, close the installed app and reopen the website once so the V2.9 service worker can update.
4. Add the website to your Android home screen again only if the old installation does not update.

TELEGRAM SECURITY
- The bot token previously pasted into chat must be revoked with BotFather. Do not reuse it.
- Create/use a replacement token, start the bot in Telegram, then enter the new token and private chat ID in Settings.
- Use “Connect & send test”, then “Test TP1 sticker”.
- Target notifications default to custom JiaxuFX stickers only. Entry signals and developing-setup/cancellation alerts remain text because they contain prices and conditions.
- If “Remember credentials” is enabled, credentials are stored unencrypted in that browser's local storage. Leave it off on shared devices.

MONITORING LIMITATIONS
- Keep the app page visible and auto scan running. Browsers suspend background tabs; this app does not scan while hidden or fully closed.
- Streaming target touches update the Home dashboard and trigger Telegram alerts immediately after the provider tick is received. Completed M1 candles reconcile the recorded outcome.
- Candle polling is the fallback if the WebSocket feed disconnects. Reconnection is automatic while the page is visible and auto scan is enabled.
- Provider timestamp lag is an estimate from the provider timestamp and browser receive time, not a guaranteed network round-trip measurement.
- API usage shown is tracked by this browser only. Requests made by other devices/apps using the same Twelve Data key are not included.
- Signal levels are reference prices, not broker orders, fills, or realised P&L. Feed gaps, spread, slippage, browser suspension and provider latency can affect results. Test on demo before relying on it.
