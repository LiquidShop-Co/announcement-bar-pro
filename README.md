# Announcement Bar Pro

> **Rotating announcements. Countdown timers. Zero apps.**

A fully-featured Shopify announcement bar built in native Liquid — rotating messages, countdown timers, and date-range scheduling. No app required, no monthly fee.

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Shopify OS 2.0](https://img.shields.io/badge/Shopify-OS%202.0-96BF48)](https://shopify.dev/docs/themes/os20)
[![Free Download](https://img.shields.io/badge/Download-Free-brightgreen)](https://liquidshop.co/script/announcement-bar-pro)

---

## The Problem

You're paying **$10/month** ($120/year) for a colored bar at the top of your page. That's money spent on something that takes 20 lines of Liquid to build properly.

## The Solution

A native Liquid announcement bar that loads server-side, weighs under **2.8kb**, and replaces every feature of expensive announcement bar apps.

---

## Features

- ✅ Multiple rotating messages with smooth CSS transitions
- ✅ Countdown timer with auto-hide on expiry
- ✅ Schedule-based display (show/hide between date ranges)
- ✅ Dismissible with localStorage memory
- ✅ Mobile-responsive auto-sizing
- ✅ Zero external dependencies

## Tech Specs

| Property | Value |
|---|---|
| **Language** | Liquid + Vanilla JS + CSS |
| **Weight** | 2.8kb |
| **Theme Compat** | Shopify OS 2.0 (Dawn-ready) |
| **JS Required** | Minimal (rotation + dismiss) |
| **API Version** | 2024-01+ |
| **Replaces** | Announcement bar apps (~$10/mo) |

---

## Installation

### Option 1 — Self Install (Free)

1. Copy `section-announcement-bar.liquid` into your theme's `sections/` folder
2. Copy `announcement-bar.css` into your theme's `assets/` folder
3. Copy `announcement-bar.js` into your theme's `assets/` folder
4. In your theme editor, go to **Header** → Add section → **Announcement Bar**
5. Configure your messages and save

### Option 2 — Professional Installation ($20)

Let our team handle it within 24 hours.
👉 [Request Installation](https://liquidshop.co/script/announcement-bar-pro)

---

## File Structure

```
announcement-bar-pro/
├── section-announcement-bar.liquid   ← Main section (add to sections/)
├── announcement-bar.css              ← Styles (add to assets/)
├── announcement-bar.js               ← Rotation + dismiss logic (add to assets/)
└── README.md
```

---

## License

MIT © [LiquidShop by Vsteq Softwares Private Limited](https://liquidshop.co)

Free to use, modify, and distribute. See [LICENSE](LICENSE) for full terms.

---

## More Free Tools

Visit **[liquidshop.co](https://liquidshop.co)** for the full collection of native Liquid tools that replace Shopify apps.
