# Code Snippets Block — closure check: solved vs. pending

Review ID: `GUIDELINES ❗LIC-SRC-ACT code-snippets-block/bplugins/4Dec26/T1 4Dec26/4.5A1`
Closed: 2026-12-04 · Re-review deadline: about **2027-02-02** (60 days)
Last checked: **2026-12-06**, against the code in this folder (version **1.1.9**).

**Ground rules you set (12-06):**
- The dashboard stays as it is.
- bpl-tools is used from outside (`../bpl-tools`, commit `120eae1`) and is not changed.
- The bPlugins API and the other calls stay.
- Instead, every external service is documented in the readme.

Related notes (Bangla): `freemius-removal-bn.md`, `bpl-tools-external-bn.md`. **Full audit with file:line for every finding: `audit-2026-12-06.md`.**

---

## ✅ Solved: issues from the email

| # | Email issue | Status now |
|---|---|---|
| 1 | **Trialware (G5)**: `Reports::summary` teaser, `csbIsPremium()` | ✅ Analytics (`includes/Insights/`) removed. No `csbIsPremium()` function, no license check, and nothing locked in the **block**. The last mention of `csbIsPremium()` (a comment in `src/Admin/utils/blocks.js`) was reworded on 12-06. ⚠️ The dashboard still shows a disabled switch on Pro blocks (see R1). |
| 2 | **No source (G4)** for `build/*.js` | ✅ Plugin sources are in `/src`. bpl-tools is linked in the readme at the exact commit: `github.com/bPlugins/bpl-tools/tree/120eae1…` (public, HTTP 200), with build steps. Freemius Checkout JS is linked to `github.com/Freemius/freemius-checkout-js` (public). `build/insights/beat.js` is gone. The freemius-lite minified files are removed. |
| 3 | **Out-of-date library**: highlight.js 11.11.1 | ✅ `assets/js/highlight.min.js` is v11.12.0. highlightjs-line-numbers.js is 2.9.1. |
| 4 | **Remote files**: templates.bplugins.com images, ps.w.org logo | ✅ None left in `build/`. The 12 theme images and the logo ship in `assets/image/`. |
| 5 | **Undocumented external services** | ✅ The readme `== External services ==` section has an intro line and an entry for **every** call in the code: Google Fonts (block typography), bPlugins product API, Freemius checkout, Google Fonts (dashboard), bblockswp.com demos, WordPress.org plugins API (and ps.w.org icons). Each entry says what, when, which data, plus Terms and Privacy links. **All 9 links checked: HTTP 200.** |
| 6 | **Analytics poisoning** (`Collector.php`) | ✅ Endpoint removed. The old cron is cleared once. |
| 7 | **Activation**: no `Requires PHP` | ✅ `Requires PHP: 7.4` is in the header and the readme. No PHP 7.4+ syntax. `php -l` passes. Activation makes no remote call (freemius-lite removed). |

### External calls found in the code, and where each is documented (12-06 sweep)
| Call | When | In readme |
|---|---|---|
| `fonts.googleapis.com` (block) | Only if a font family is chosen in Typography | ✅ Google Fonts |
| `api.bplugins.com/wp-json/bpl/v1/products/24583` | When the Pricing or Feature Comparison tab is opened | ✅ bPlugins product API |
| `checkout.freemius.com` (iframe) | Only when Buy/Get Pro is clicked (`fs.js` creates the iframe on `open()`) | ✅ Freemius checkout |
| `fonts.googleapis.com` (`@import` in `admin-dashboard.css`) | When the Demo & Help page is opened | ✅ Google Fonts in the dashboard |
| `bblockswp.com/demo/…` (iframe) | Only when a demo card is clicked (modal) | ✅ Live demos |
| `api.wordpress.org` + `ps.w.org` icons | When "Our Plugins" is opened | ✅ WordPress.org plugin directory |
| YouTube embed code (Welcome) | Never: no video is set in `data.js` | — (not needed) |
| PHP (`wp_remote_*`) | None | — |

## ✅ Also solved (12-05 / 12-06)

- freemius-lite usage-data SDK removed (vendor folder, `csb_fs()`). The free plugin still steps aside when Pro is active, whichever loads first (tested).
- **Plugin Check** (WP-CLI, run on a copy filtered by `.distignore`): **0 real errors**. The only items were the text-domain warnings caused by the temporary folder name.
  - Fixed via `.distignore`: hidden-file errors, `.git`, `*.map`, and `src/shortcode/csbClipBoard.js`. That file is unused, but Plugin Check flags it as a "core library" file because of its name.
- Old-user safety: the front-end bundle `view.js` is unchanged. Old blocks saved with Pro themes still render. Shortcode and post type work. Tested free-only, Pro-first and free-first with `WP_DEBUG` on: no notices, no output.
- Shortcode prints only published snippets. CodeMirror leftovers are removed.

---

**Fixed in the 12-06 audit:** page-wide `html`/`.dashicons` CSS in `src/blocks/code-highlight/style.scss` (now scoped). WPCS logic errors in `code-snippets-block.php` and `CustomColumn.php`. WPCS security sniffs: 0.

## ⚠️ Remaining risks: left on purpose (you chose: no dashboard / bpl-tools change)

They come from `../bpl-tools` and are in `build/admin-dashboard.*`. The reviewer may raise them again. The email warns: *"If more issues of the same nature are found … this plugin will not be reviewed again."*

| # | Risk | Source | Level |
|---|---|---|---|
| R1 | Pro blocks show a **disabled toggle** on the Blocks page. It looks like a locked feature (G5). | `bpl-tools/Admin/Blocks/Block.js` | 🔴 |
| R2 | The dashboard CSS **hides all WordPress admin notices** (`.notice{display:none!important}`) on the Demo & Help page. This reaches WordPress's own interface. | `bpl-tools/Admin/style.scss` | 🔴 |
| R3 | **Google Fonts** loaded in the admin. It's documented, but reviewers usually ask for local fonts in wp-admin. | `bpl-tools/Admin/style.scss` | 🟡 |
| R4 | **"Go … Pro & Unlock More!"** wording | `bpl-tools/Admin/Welcome/ProAds` | 🟡 |
| R5 | A full **Pricing page with checkout** inside the plugin ("WordPress.org is not a marketplace") | Pricing / FeatureCompare | 🟡 |
| R7 | **Editor CSS from bpl-tools restyles the editor for every post**: `.editor-styles-wrapper{max-width:inherit!important}`, full-align width, `.components-button .dashicon`, global `.mt*`/`.gap*` utilities (`bpl-tools/Components/style.scss:27,32,103,216`) | `bpl-tools/Components/style.scss` | 🟡 |
| R6 | Activate All / Deactivate All buttons that save nothing | `bpl-tools/Admin/Blocks/index.js` | 🟢 |

If the review comes back on these, the fix belongs in bpl-tools (optional props, so other plugins don't change), pushed to GitHub, and then the readme commit hash is updated. The GitHub `origin/main` already removed the Google Fonts import (commit `f78e119`).

## ⏳ Pending: you must do these before SVN

1. [ ] **Production build.** Your `npm start` watcher is running for this plugin, so `build/` is currently a **dev build** (unminified, with `.map` files). Stop it, then run `npm run build`.
2. [ ] **bpl-tools local change:** `bpl-tools/utils/icons.js` has an uncommitted `eyeIcon` that ends up in the build, so the build doesn't match commit `120eae1` exactly. Either stash it before step 1, or commit and push it and update the commit hash in the readme (2 places).
3. [ ] **Browser check** with `WP_DEBUG` on: the block (all themes, headers, copy, line numbers), the shortcode, and every Demo & Help tab.
4. [ ] **Screenshots**: retake any that still show analytics or the old dashboard.
5. [ ] **Zip/SVN**: copy the folder **using `.distignore`**. Don't use `npm run plugin-zip`: with no `"files"` list in `package.json` it would leave out `src/`, `assets/` and `includes/`. The `../bpl-tools` folder is not part of the zip, which is correct: it's linked. Then `trunk/` and `svn cp trunk tags/1.1.9`.
6. [ ] **Reply to the email.** Mention: analytics/license removed, source in `/src` plus the bpl-tools GitHub link at a fixed commit, all external services documented, highlight.js updated, Requires PHP added, tested with WP_DEBUG and Plugin Check.

### Minor (optional)
- `languages/` (created 12-06 10:07 by `npm run i18n`): the files are named `code-highlight-*`, but the text domain is `code-snippets-block`, so WordPress never loads them. Harmless. Either rename them, add `languages` to `.distignore`, or fix the `i18n-*` scripts in `package.json`.
- The dashboard changelog in `src/Admin/utils/data.js` says *"nothing is loaded from a remote server until you open a live demo or the Pricing page"*. Since the dashboard now loads Google Fonts, that's no longer exact. Left as is (dashboard text unchanged).
- `.eslintignore` still lists `src/bpl-tools/`. It's dead, but harmless.
