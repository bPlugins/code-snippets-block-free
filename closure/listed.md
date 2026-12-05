# Code Snippets Block — closure issues: solved vs. still open

Review ID: `GUIDELINES ❗LIC-SRC-ACT code-snippets-block/bplugins/4Dec26/T1 4Dec26/4.5A1`
Closed: 2026-12-04 · Must pass re-review by about **2027-02-02** (60 days)
Last updated: 2026-12-05 (version **1.1.9**, rebuilt and tested in the browser after these changes)

---

## ✅ Issues from the email — all solved

| # | Issue from the email | Fix |
|---|---|---|
| 1 | **Trialware (G5)**: `Reports::summary` teaser behind `csbIsPremium()` | Analytics, `csbIsPremium`, license checks, Pro themes/controls and the license (Activation) screen are removed. The dashboard has no license screen. Pro blocks are only **listed** with a "Pro" badge, a "Get Pro" link and a demo link. They have no switch, because they are not in this plugin. `isPremium` in the dashboard is a constant `false` (`src/Admin/utils/data.js`). |
| 2 | **No source for compiled JS/CSS (G4)** | All sources are in `src/`, including the bpl-tools components the dashboard uses (`src/bpl-tools/Admin/*`). readme "Source Code & Build" lists them, plus the minified Freemius Checkout JS (`src/bpl-tools/Admin/lib/fs.js`) with its GitHub link. `build/insights/beat.js` is gone. |
| 3 | **Out-of-date library** (highlight.js 11.11.1) | highlight.js **11.12.0** (latest), highlightjs-line-numbers.js 2.9.1 (latest). |
| 4 | **Remote files**: templates.bplugins.com demo images, ps.w.org logo | All 12 theme screenshots and the logo now ship with the plugin (`assets/image/demos/`, `assets/image/icon-128x128.png`) and are bundled into `build/images/`. Verified in the browser: the Demos modal image loads from `wordpressdev.local`. |
| 5 | **Undocumented external services** (api.bplugins.com fetch, bblockswp.com iframes) | readme `== External services ==` now documents each remote call the dashboard makes, with **working** Terms/Privacy links (all checked, HTTP 200): bPlugins product API (Pricing/Feature Comparison tabs), Freemius checkout ("Buy" button), bblockswp.com live demos (only on click), WordPress.org plugins API (Our Plugins). The old bPlugins Terms link `terms-and-conditions/` returned **404** and is now `terms-of-service/`. |
| 6 | **Analytics poisoning** (`Collector.php`) | Endpoint removed. The old cron is cleared once. |
| 7 | **Activation**: no `Requires PHP` | Header has `Requires PHP: 7.4`. No PHP 7.4+ syntax. `php -l` is clean. |

## ✅ The other issues listed earlier — solved

| Issue | Fix |
|---|---|
| Old `languages/` files with "Unlock … Pro" strings | Folder removed (wordpress.org serves translations). |
| Admin dashboard loaded Google Fonts | `@import` removed from `src/bpl-tools/Admin/style.scss`. The admin uses system fonts. `build/admin-dashboard.css` has no `googleapis`. |
| Dashboard CSS hid all WordPress admin notices | That rule is removed. |
| freemius-lite JS **redirect** after activation + raw `<script>` tags | Redirect removed. The opt-in init now goes through `wp_add_inline_script()`. SDK scripts and the notice div load only on the Plugins screen and the opt-in screen (`is_sdk_screen()` in `vendor/freemius-lite/inc/Base/FSActivate.php`). Tested: the first admin page after login stays on `index.php`. |
| freemius-lite uninstall fatal (non-static callback) + undefined `$this->fs_version` | `_uninstall_plugin()` is now static and sends nothing. `self::FS_VERSION` is used. |
| Fatal `Class "CSB\Init" not found` | All classes use the `CSBCH` namespace. |
| **CodeMirror files deleted but still loaded** (404 in editor and front end) | Removed `codeMirror` from `block.json` (editorScript, editorStyle, style, viewScript) and from `Enqueue.php`. The block never used it. |
| Shortcode printed drafts/private snippets | Only `publish` snippets are printed, unless the user can `read_post`. |
| Dashboard changelog said "New (Pro): Code Analytics" | Removed from the dashboard changelog. "Unlock" wording in ProAds and FeatureCompare is reworded. |
| Unused npm packages `mermaid`, `html-to-image` | Uninstalled. |
| Plugin name "Code Snippets Block free" | Renamed to "Code Snippets Block". |
| Dashboard Docs link 404 (`/docs/code-snippets-block/`) | Points to `https://bplugins.com/docs/`. |

## 🖥️ Admin dashboard — same as Pro (minus licensing)

Pages: **Welcome** (Getting Started, Blocks card, Changelog, "Get more with Pro" card, help cards) · **Blocks** (search, the free block shown as "Required", 16 Pro blocks with Pro badge, Get Pro and demo links) · **Demos** (modal: 12 bundled theme screenshots plus 16 live demos) · **Pricing** (live prices, Freemius checkout) · **Feature Comparison** · **Our Plugins** (header button).
Not included: **Activation/license** screen (trialware) and the **Black Friday deal page** (sale ends 2026-12-07).

Browser test (2026-12-05, headless Chromium, admin user, Pro plugin inactive): all 6 tabs render, **0 JS errors, 0 failed requests, 0 new PHP log lines**. The only remote requests from the plugin are the documented ones above.

---

## ⚠️ Points to know

- **Live demo iframes (bblockswp.com):** they are documented now, as the email asked. The guidelines still list "iframe with a help doc" as not preferred. If the reviewer objects, change `type: 'iframe'` to open in a new tab (`src/bpl-tools/Admin/Demos/index.js`).
- `vendor/freemius-lite/start.php` still has `is_premium()` / `can_use_premium_code()` stubs that always return `false`. The free plugin never calls them. They are kept because the Pro plugin may call them when both are installed.
- The readme changelog still mentions the 1.1.8 Black Friday entry and the old 1.1.6 analytics line. That is history only and is fine.

## ⏳ Still to do (you)

1. [ ] Click through the dashboard yourself and test the Code block in the editor and on the front end (all 6 themes, copy, line numbers, shortcode) with `WP_DEBUG` on.
2. [ ] Run **Plugin Check** (Tools → Plugin Check) and fix any errors.
3. [ ] Retake screenshot 1 (dashboard) if it changed.
4. [ ] Zip using `.distignore` (keep `src/`, `assets/image/demos/`, `package.json`, `package-lock.json`, `webpack.config.js`).
5. [ ] SVN: `trunk/` + `svn cp trunk tags/1.1.9`.
6. [ ] Reply to the review email (template in `closure/plan.md`), and add: "Demo images are bundled, every remote call of the dashboard is documented under External services, admin Google Fonts and the opt-in redirect were removed."
