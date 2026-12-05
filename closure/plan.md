# Code Snippets Block — WordPress.org closure fix plan & status

Review ID: `GUIDELINES ❗LIC-SRC-ACT code-snippets-block/bplugins/4Dec26/T1 4Dec26/4.5A1`
Closed: 2026-12-04 · Must pass re-review within 60 days (by ~2027-02-02)
Fixed version: **1.1.9** (in this folder, `code-snippets-block-free/`)

**Decision (2026-12-05):** the wp.org plugin contains only free features. All Pro features and Pro blocks are removed from this copy. The "Demo & Help" dashboard keeps only the **Blocks** list and **Demos** (as links). Old users' sites must not break.

> This folder is the free copy. Pro is developed separately in `../code-snippets-block/` and is not touched.
> Backup of this folder before the changes (without node_modules): `C:\Users\PROSAN~1\AppData\Local\Temp\claude\s\907230638732\scratchpad\csb-free-backup-20261205` (a temp folder; copy it somewhere permanent if you want to keep it).

---

## Issues → why → what was done

| # | Review issue | Why it happened | Status / fix in 1.1.9 |
|---|---|---|---|
| 1 | 🔴 **Trialware (G5)**, e.g. `Reports::summary` teaser | Shared code checked `csbIsPremium()` / `csbIsPipeChecker`. Freemius strips premium *folders* but not checks inside shared PHP/JS, so locked features shipped: Pro themes with a "requires a Pro license" overlay, `BControlPro` controls that did nothing, a blurred analytics teaser with demo data, a license screen, Pro block toggles | ✅ **Removed.** Pro themes (white, github, gradient-light, vs-dark, codepen-embed, far), headers three/four, 7 Pro style controls, upsell card and Pro modal removed from the block. `csbIsPremium()`, `CSBCH_HAS_PRO`, LicenseActivation, Ajax block toggles, the 17 Pro block folders, ai.php, remote.php, Deal page, promo banner and promo link deleted. Code Analytics removed from free (it was only a locked teaser there). |
| 2 | 🔴 **No source for build files (G4)** | JS imported `../../bpl-tools`, a library *outside* the plugin folder, so its source never shipped; no source note in readme | ✅ The 42 bpl-tools files the build uses are copied into `src/bpl-tools/` (GPL, LICENSE.md included) and imports point there; build verified to use **0** files outside the plugin. Barrel imports replaced with direct imports (no @dnd-kit/react-ace needed). `== Source Code & Build ==` section added to readme. `src/` must be in the zip (see `.distignore`). |
| 3 | Out-of-date highlight.js 11.11.1 | Old copy in `assets/js` + npm | ✅ highlight.js **11.12.0** (assets + npm), highlightjs-line-numbers.js **2.9.1**; version comes from the `CSBCH_HLJS_VERSION` constant |
| 4 | Remote files (templates.bplugins.com images, bblockswp.com iframes, ps.w.org logo) | Dashboard demo modal loaded them | ✅ Demo modal/images removed. Blocks and Demos pages are local cards; demos are plain `target=_blank` links. Logo is a local inline SVG. |
| 5 | Undocumented external service (api.bplugins.com fetch) | bpl-tools Pricing / FeatureCompare / DealPage fetched prices on load | ✅ Those components are removed, so free has no fetch. `== External services ==` added to readme: Google Fonts (only when the user picks a font) and the opt-in usage SDK (freemius-lite: nothing sent without opt-in). |
| 6 | Analytics poisoning (`Collector.php:124,130`) | Public beacon endpoint | ✅ Removed with Code Analytics (no public endpoint any more). |
| 7 | Activation: no `Requires PHP`, typed property needs PHP 7.4 | Header missing; `class-csb-promo-link.php` typed property | ✅ Header now has `Requires PHP: 7.4`; the promo-link file is deleted. No PHP 7.4+ syntax left in the PHP. |

## Old-user safety (no site breaks)

- The block is dynamic (`save: () => null`), so removing options can't make old posts "invalid".
- `block.json` attributes are all kept. Blocks saved with a Pro theme/header use `safeTheme()` / `safeHeader()` (`src/blocks/code-highlight/utils/options.js`) and **fall back to the default theme/header**. Before, free users saw a lock overlay instead.
- Colour attributes set by theme presets (headerBg, codeBg …) still render through `Style.js`.
- `[csb_code id=X]`: unregistered `bch/*` blocks (made with Pro) are skipped and nothing leaks. The shortcode now accepts only `bch_block` posts, so it can no longer print drafts or private pages.
- The analytics DB table and its data are **kept** (useful if the user moves to Pro); only the orphaned daily cron `csb_insights_prune` is cleared once.
- The `function_exists('csb_fs')` guard and `set_basename()` are kept, so having Pro installed alongside free still works as before.

## Verification done (2026-12-05)

- `npm run build`: clean (only bundle-size warnings).
- `php -l` on all PHP: OK (PHP 8.2).
- Live WordPress load with **only** this plugin active (in memory, the site's active_plugins option unchanged): 14/14 checks pass, **0 PHP notices/warnings**, no output while loading. Checks covered: only `bch/code-highlight` registered, old github/four block renders, shortcode skips the Pro block and refuses a draft page, dashboard data has no premium/license fields.
- Sweep of shipped files: no `csbIsPremium|isPremium|ProModal|BControlPro|Upgrade|license` left. Remaining URLs in build are only links (bplugins.com, bblockswp.com demos, wordpress.org) and Google Fonts on demand.

## Still to do (you)

1. [ ] **Test in the browser** on a clean WP with `WP_DEBUG` on (PHP 7.4 too, if possible): add the Code block, try all 6 themes and both headers, copy button, line numbers, output section, the shortcode, the Demo & Help pages. Also open an old post that used a Pro theme. (You can run the plugin-test-agent for this.)
2. [ ] Run **Plugin Check** (Tools → Plugin Check) on this copy.
3. [ ] Retake **screenshots** 1 and 5 if they still show the old dashboard or the copy-count column (captions are already updated in readme).
4. [ ] Zip: include `src/`, `package.json`, `package-lock.json`, `webpack.config.js`; exclude what `.distignore` lists (node_modules, closure, todo.txt, readme.md …).
5. [ ] SVN: `trunk/` ← this folder (minus .distignore list), then `svn cp trunk tags/1.1.9`. Version 1.1.9 is already set in the header and Stable tag.
6. [ ] Reply to the review email (template below).
7. [ ] (Optional) The text domain is `code-snippets-block` but the `languages/` files are named `code-highlight-*`. Rename or remove them (wp.org serves translations).

### Reply email template
```
Hi Plugins Team,

Thank you for the review. Version 1.1.9 is now in SVN (trunk and tags/1.1.9).

- Trialware: all license/premium checks were removed. The plugin now contains only its free
  features; Pro-only themes, settings, blocks, the license screen and the analytics teaser
  were removed from the code. The dashboard only links to the separate Pro plugin's demos.
- Source: the full source, including the UI library previously outside the plugin, is in /src.
  Build instructions are in the readme ("Source Code & Build").
- Remote files: no images or iframes are loaded from remote servers; demos are plain links.
- External services: the pricing API call was removed. Google Fonts (only when a font is chosen)
  and the opt-in usage SDK are documented under "External services".
- The public analytics endpoint was removed.
- Added "Requires PHP: 7.4" to the plugin header; highlight.js updated to 11.12.0.
- Tested on a clean install with WP_DEBUG enabled and with Plugin Check.

Best regards,
bPlugins
```
