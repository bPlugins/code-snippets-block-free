# Code Snippets Block — closure issues: solved vs. still open

Review ID: `GUIDELINES ❗LIC-SRC-ACT code-snippets-block/bplugins/4Dec26/T1 4Dec26/4.5A1`
Closed: 2026-12-04 · Must pass re-review by about **2027-02-02** (60 days)
Checked: 2026-12-05, against the current folder (version **1.1.9**, build dated 2026-12-05 14:30, newer than all `src/` edits)

---

## ✅ Solved (checked in the code)

| # | Issue from the email | What I checked / found |
|---|---|---|
| 1 | **Trialware (G5)**: `Reports::summary` returned a teaser unless `csbIsPremium()` | `includes/Insights/`, `Reports`, `csbIsPremium`, `isPremium`, `ProModal`, `BControlPro`, license screen: **none left** in `src/`, `includes/` or `build/`. Only `bch/code-highlight` is registered. The dashboard lists Pro blocks only as "Available in Pro" with demo links. That is allowed: the plugin only points to a separate plugin and nothing is locked. |
| 2 | **No source for compiled JS/CSS (G4)**: admin-dashboard.js, view.js, index.js, shortcode.js, insights/beat.js | All sources are in `src/` (Admin, blocks, shortcode, bpl-tools copied in with LICENSE.md). `build/insights/beat.js` no longer exists. `.distignore` keeps `src/`, `package.json`, `package-lock.json` and `webpack.config.js` in the zip. readme has `== Source Code & Build ==`, which lists the 3rd-party libraries with GitHub links. |
| 3 | **Out-of-date library**: highlight.js 11.11.1 | `assets/js/highlight.min.js` header shows **v11.12.0**, and `highlightgo.js` is built for 11.12.0. npm latest is 11.12.0, and highlightjs-line-numbers.js 2.9.1 is also the latest. |
| 4 | **Remote files**: templates.bplugins.com images, bblockswp.com iframes, ps.w.org logo | No `templates.bplugins.com`, `ps.w.org` or demo iframe left in the build. Demos are plain `target=_blank` links. |
| 5 | **Undocumented external service**: `fetch(api.bplugins.com/.../products)` | No such fetch in the build. The remaining `fetch(` hits are react-router internals. readme has `== External services ==` (Google Fonts for blocks, plus opt-in usage data to api.bplugins.com and wp.freemius.com, with Terms and Privacy links). |
| 6 | **Analytics poisoning**: `Collector.php:124,130` public endpoint | The Collector and its public endpoint are removed. `clean_legacy_cron()` clears the old `csb_insights_prune` cron once. |
| 7 | **Activation**: no `Requires PHP`, typed property needs PHP 7.4 | Plugin header has `Requires PHP: 7.4` (readme too). The promo-link class is deleted, and no PHP 7.4+ syntax is left. `php -l` (PHP 8.2) passes on every PHP file. |
| 8 | Assets only on own screens | `Enqueue.php`: the dashboard JS/CSS loads only on `page=bch_Dashboard`, and the shortcode JS/CSS only for the `bch_block` post type. The freemius-lite opt-in assets load only on `plugins.php` and the opt-in page. |
| 9 | Activation contacts external servers | freemius-lite `_activate_plugin_hook()` sends data only if `is_site_tracking_allowed` is set (the user opted in), so nothing is sent without consent. |
| 10 | Version bump | Header `Version: 1.1.9` = readme `Stable tag: 1.1.9` = `CSBCH_PLUGIN_VERSION`. |

---

## ❌ Still open: fix these before you upload

### 1. 🔴 Old translation files still contain Pro / "Unlock" strings (high)
`languages/code-highlight.pot` and `code-highlight-en_US.po`, plus 3 of the `.json` files, still contain strings from removed features, e.g. `"Unlock Code Analytics with Pro"`, `"Unlock Analytics"`, `"Report (Pro)"`, `"Send copy events to Google Analytics / GTM"`. A reviewer who searches for "Unlock" will see these as trialware traces. The files are also named `code-highlight-*` while the text domain is `code-snippets-block`, so WordPress never loads them.

**How to fix (pick one):**
- Easiest: **delete the `languages/` folder.** wordpress.org serves translations for the `code-snippets-block` text domain automatically.
- Or regenerate it with the right domain:
  `wp i18n make-pot . languages/code-snippets-block.pot --domain=code-snippets-block --exclude=node_modules,src,closure`
  Then delete all old `code-highlight*` / `code-snippets-block-code-highlight-*` files, and fix the `i18n-pot` script in `package.json` the same way.

### 2. 🟠 Google Fonts loaded remotely in the admin dashboard, and not documented (medium)
`build/admin-dashboard.css` starts with `@import url(https://fonts.googleapis.com/css2?family=Lato…&family=Roboto…)`. It comes from `src/bpl-tools/Admin/style.scss:3`. The readme only mentions Google Fonts for block typography, not this admin call. The email said: "If the file isn't part of WordPress Core, include it locally."

**How to fix:** remove that `@import` line from `src/bpl-tools/Admin/style.scss`. Use the WP admin system font stack, or bundle Lato/Roboto `.woff2` files locally under `assets/fonts/` with `@font-face`. Then `npm run build` and confirm `grep googleapis build/admin-dashboard.css` returns nothing.

### 3. 🟠 freemius-lite forces a redirect to the opt-in page (medium)
`vendor/freemius-lite/inc/Base/FSActivate.php` → `admin_head()` prints `<script>window.location.href='admin.php?page=…-opt-in'</script>` on the **first admin page** opened after activation (any page except the post editor). Reviewers check "activation should print nothing" and may treat this as hijacking the admin (guideline 11). Other points in the same file:
- `initialize_opt_in()` and `admin_head()` echo raw `<script>` tags. wp.org wants `wp_add_inline_script()`.
- `fs_admin_notice()` prints a `<div class="fs_notice_board">` on **every** admin page.

**How to fix:** remove the JS redirect in `admin_head()`. Instead, show a dismissible opt-in notice only on `plugins.php` and the plugin's own screens (the "Opt In" link on the Plugins row already exists). Move the inline scripts to `wp_add_inline_script( 'bsdk-opt-in', … )`. Print `fs_admin_notice()` only on `plugins.php` and the plugin's own screens.

### 4. 🟡 Dashboard changelog still advertises Pro analytics (low)
`src/Admin/utils/data.js:173-174`: `'New (Pro): Code Analytics dashboard …'` and `'New (Pro): CSV export and optional GA4 / Google Tag Manager …'`. These are old history, but they show inside the free plugin's dashboard and in `build/admin-dashboard.js`.

**How to fix:** delete those two lines (or the whole old entry) from the dashboard changelog, then rebuild. The readme changelog can stay as is.

### 5. 🟡 Unused npm dependencies (low)
`package.json` lists `mermaid` and `html-to-image`, but nothing in `src/` imports them (they were for the removed Pro blocks). A reviewer who runs `npm install && npm run build` should get the same build from a clean list.

**How to fix:** `npm uninstall mermaid html-to-image`, then `npm run build`. Optional: replace the scaffold defaults in `package.json` (`"name": "code-highlight"`, "Example block scaffolded…", author "The WordPress Contributors").

### 6. 🟡 Shortcode prints snippets of any status (low, security hygiene)
`includes/rootPlugin/ShortCode.php` accepts any `bch_block` post, including draft, private or trashed ones. Any author can put `[csb_code id=X]` in a post and print someone else's unpublished snippet.

**How to fix:** after the post-type check, add:
```php
if ( 'publish' !== $post->post_status && ! current_user_can( 'read_post', $post->ID ) ) {
	return '';
}
```

### 7. 🟡 Small cleanups (low)
- Plugin header `Plugin Name: Code Snippets Block free` → rename to `Code Snippets Block`.
- `src/Admin/Components/Welcome.js` still has a YouTube iframe player, but `data.js` sets no `video`, so it never runs. YouTube embeds are allowed, but removing dead code avoids a question from the reviewer.

---

## ⏳ Not done yet (testing and release)

1. [ ] Fix open items 1–3 above (4–7 are recommended).
2. [ ] `npm run build`, then confirm the build has no `googleapis`, `Unlock` or `(Pro)` upsell strings.
3. [ ] Test on a **clean WP with `WP_DEBUG` + `WP_DEBUG_LOG` on** (on PHP 7.4 if possible): activate → no notices, no output, no forced redirect. Add the block, try all free themes and both headers, the copy button, line numbers, the shortcode, Demo & Help. Open an old post that used a Pro theme (it should fall back to the default theme).
4. [ ] Run **Plugin Check** (Tools → Plugin Check) and fix all errors.
5. [ ] Retake screenshots if any still show removed features.
6. [ ] Zip using `.distignore` (keep `src/`, `package.json`, `package-lock.json`, `webpack.config.js`).
7. [ ] SVN: update `trunk/`, then `svn cp trunk tags/1.1.9`. If you change anything after uploading 1.1.9, bump to 1.2.0 in the header, readme and constant.
8. [ ] Reply to the review email. A template is in `closure/plan.md`. Add one line: "Admin Google Fonts import removed; opt-in redirect removed."
