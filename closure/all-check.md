# Code Snippets Block 1.1.9: sheet issue check ("All Issues" tab, 32 items)

Checked: **2026-12-06**, against the code in this folder, the bundled `../bpl-tools` (commit `120eae1`), and the current `build/`.
Code changes: **none**. This file is a listing only.

**Status key:**
- ✅ **Solved**: the problem is not in this plugin.
- ❌ **Issue**: the problem is present.
- ⚠️ **Partial**: mostly fine, but one part is still open.

## Summary

| Status | Count | Items |
|---|---|---|
| ✅ Solved | 23 | 1, 2, 4, 5, 7, 9, 10, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 24, 27, 28, 29, 30, 31 |
| ❌ Issue | 6 | 6, 8, 22, 23, 25, 32 |
| ⚠️ Partial | 3 | 3, 11, 26 |

Of the open items, 6, 8 (part) and 23 are in the **dashboard / bpl-tools**, which you asked not to change. Items **22, 25, 26 and 32** are in this plugin's own code and can be fixed without touching the dashboard.

---

## 1. ✅ Solved: Remote sample images/media
- **Where:** none. The theme images and logo ship in `assets/image/` and `build/images/`. There are no `templates.bplugins.com` or `ps.w.org` image URLs in `build/`.
- **How to:** nothing to do.

## 2. ✅ Solved: Source code for compiled files (G4)
- **Where:**
  - Plugin sources: `src/`.
  - readme "Source Code & Build": the bpl-tools GitHub link at commit `120eae1`, the Freemius Checkout JS link, and the highlight.js link.
- **Note:** the current `build/` is a dev build, and it includes the uncommitted `bpl-tools/utils/icons.js` (`eyeIcon`).
- **How to:**
  1. Stash or commit `icons.js`.
  2. Stop `npm start`, then run `npm run build`.
  3. If you committed, update the commit hash in the readme (2 places).

## 3. ⚠️ Partial: Google Fonts loaded without consent
- **Where:**
  - Block: fonts load only when the user picks a font family. ✅ Allowed and documented.
  - Dashboard: `../bpl-tools/Admin/style.scss:3` has `@import url(fonts.googleapis.com …Roboto/Lato)`. This loads on every Demo & Help page visit. It is documented in the readme, but it has no consent and isn't hosted locally.
- **How to:** remove the `@import` in bpl-tools (origin/main already did this in commit `f78e119`), or ship the fonts locally. Then rebuild. (bpl-tools rule: not changed.)

## 4. ✅ Solved: GPL-incompatible libraries
- **Where:** none. highlight.js (BSD-3), highlightjs-line-numbers (MIT) and Freemius Checkout JS (MIT) are all GPL-compatible.
- **How to:** nothing to do.

## 5. ✅ Solved: Template library phoning home
- **Where:** none. The plugin has no template library and makes no remote template calls.
- **How to:** nothing to do.

## 6. ❌ Issue: Trialware / locked features (G5)
- **Where:**
  - Block (editor and front end): ✅ nothing locked. There is no `isPremium` or `(Pro)` in `src/blocks/**`.
  - Dashboard: the switch on Pro blocks is disabled and opens a Pro modal. This is in `../bpl-tools/Admin/Blocks/Block.js:43-48`. The data comes from `src/Admin/utils/blocks.js:45-157` (`isPremium: true` ×16).
- **How to:** don't show Pro blocks as disabled switches. Either:
  - remove the Pro entries from `blocks.js`, or
  - show them only as a plain list or link ("Available in the Pro plugin"), with no switch.

## 7. ✅ Solved: Remote CDN scripts/styles
- **Where:** none. All `wp_enqueue_*` calls load local files.
- **How to:** nothing to do.

## 8. ❌ Issue: Unused lock / premium code left in the plugin
- **Where:**
  - `src/Admin/Components/Welcome.js:157-323`: `isPremium` branches and "Upgrade to Pro" (`:307`)
  - `../bpl-tools/Admin/Header/index.js:67-69`: "Upgrade Pro"
  - `../bpl-tools/Admin/Blocks/Card`: the `isPremium` badge
  - `src/Admin/dashboard.scss:2948-3180`: dead license-activation CSS (`.bp3dActivationLicense*`). The word "license" ends up in `admin-dashboard.css`.
  - `src/Admin/utils/data.js:347-372`: "(Pro)" theme demos
- **How to:** delete the dead license CSS block. It has no visual effect, so this is safe. Remove the `isPremium` branches, or keep them only as an informational "Pro plugin" link. (Dashboard rule: not changed.)

## 9. ✅ Solved: Analytics / usage limits
- **Where:** none. `includes/Insights/` and `build/insights/beat.js` are removed, and freemius-lite is removed.
- **How to:** nothing to do.

## 10. ✅ Solved: `WP_PLUGIN_DIR` / `WP_PLUGIN_URL` used directly
- **Where:** none. The plugin uses `plugin_dir_path()` and `plugin_dir_url()` (`code-snippets-block.php`).
- **How to:** nothing to do.

## 11. ⚠️ Partial: Text domain
- **Where:**
  - PHP and `src/`: ✅ all 44 calls use `'code-snippets-block'`.
  - Bundled bpl-tools strings in `build/admin-dashboard.js` and `build/blocks/code-highlight/index.js`: about 1,084 `__()` calls with **no text domain**.
  - `languages/code-highlight-*`: the file names don't match the domain `code-snippets-block`, so WordPress never loads them.
- **How to:** add the domain to the bpl-tools strings at build time (upstream bpl-tools uses a babel plugin for this). Then either rename `languages/` to `code-snippets-block-*`, add it to `.distignore`, or fix the `i18n-*` scripts in `package.json`.

## 12. ✅ Solved: Requires at least
- **Where:** `Requires at least: 6.5` is in `code-snippets-block.php` and `readme.txt`, and it matches `block.json`.
- **How to:** nothing to do.

## 13. ✅ Solved: ps.w.org logo / Freemius pricing
- **Where:** the logo is local (`assets/image/`). The Freemius checkout opens only on click and is documented in the readme.
- **How to:** nothing to do.

## 14. ✅ Solved: Shortcode output escaping
- **Where:**
  - `includes/rootPlugin/ShortCode.php`: `absint` and the CPT check, with output from `render_block`.
  - `build/blocks/code-highlight/render.php`: `esc_attr`, `esc_html` and `wp_json_encode`.
- **How to:** nothing to do.

## 15. ✅ Solved: gettext with a variable domain or text
- **Where:** none. Every string is a literal, and the domain is a literal.
- **Minor (optional):** some admin labels are untranslated:
  - `includes/rootPlugin/Init.php:17-25` (CPT labels)
  - `includes/rootPlugin/AdminMenu.php:14-15`
  - `includes/rootPlugin/CustomColumn.php:14-15,23`
- **How to (optional):** wrap them in `__( '…', 'code-snippets-block' )`.

## 16. ✅ Solved: Capability and nonce checks
- **Where:**
  - There is no settings save, no AJAX and no REST route.
  - Duplicate checks the nonce, the `edit_post` and `create_posts` capabilities, and uses `absint` and `wp_safe_redirect`.
- **How to:** nothing to do.

## 17. ✅ Solved: Deactivating other plugins / YouTube embed
- **Where:**
  - The plugin never calls `deactivate_plugins`. If Pro is active, it only steps aside (`csbch_is_pro_plugin_active()`).
  - No YouTube video is set in `data.js`.
- **How to:** nothing to do.

## 18. ✅ Solved: Outdated libraries
- **Where:** `assets/js/highlight.min.js` is 11.12.0 (latest). `highlightlinenumber.js` is 2.9.1.
- **How to:** nothing to do.

## 19. ✅ Solved: External services documented
- **Where:** the readme `== External services ==` section covers:
  - Google Fonts (block)
  - bPlugins API
  - Freemius checkout
  - Google Fonts (dashboard)
  - bblockswp.com
  - WordPress.org API / ps.w.org

  Each entry has Terms and Privacy links, and all of them return HTTP 200.
- **How to:** nothing to do.

## 20. ✅ Solved: Direct include of WordPress core files
- **Where:** none. There is no `require … wp-load.php` or `wp-admin/includes`.
- **How to:** nothing to do.

## 21. ✅ Solved: Admin menu position / top-level menu
- **Where:** `includes/rootPlugin/AdminMenu.php` adds a submenu under the `bch_block` post type only.
- **How to:** nothing to do.

## 22. ❌ Issue: Missing `ABSPATH` guard (direct file access)
- **Where:** these generated files have no `defined('ABSPATH') || exit;`:
  - `build/admin-dashboard.asset.php`
  - `build/blocks/code-highlight/index.asset.php`
  - `build/blocks/code-highlight/view.asset.php`
  - `build/shortcode.asset.php`

  All other PHP files have the guard. These files only `return array(...)`, so the risk is low, but Plugin Check and reviewers can flag them.
- **How to:** add a guard at build time without hand-editing `build/`. For example, a small webpack plugin, or a `postbuild` script in `package.json` that adds `<?php if ( ! defined( 'ABSPATH' ) ) { exit; } ?>` after the opening `<?php` in `build/**/*.asset.php`. Run it after `npm run build`.

## 23. ❌ Issue: Hiding admin notices / CSS that changes WordPress's own UI
- **Where:**
  - Redirect on activation: ✅ none.
  - Admin assets: ✅ loaded only on the plugin's own pages (`includes/rootPlugin/Enqueue.php`).
  - ❌ `../bpl-tools/Admin/style.scss:5-21`: `.notice, .fs-notice … { display:none !important }` hides **all** WordPress admin notices on the Demo & Help page.
  - ❌ `../bpl-tools/Components/style.scss`, imported by `src/blocks/code-highlight/Settings.js:31`, restyles the editor for **every** post:
    - `:27` `.editor-styles-wrapper { max-width: inherit !important }`
    - `:31-33` full-align width
    - `:100-109` global `.mt*` / `.gap*` utility classes with `!important`
    - `:216` `.components-button.has-icon .dashicon`
- **How to:**
  - Delete the notice-hiding rule.
  - Scope the editor rules under the block's own class (`.wp-block-bch-code-highlight` / the plugin's panel class), or don't import `Components/style.scss` globally.

  (bpl-tools rule: not changed.)

## 24. ✅ Solved: Shortcode shows drafts or private posts
- **Where:** `includes/rootPlugin/ShortCode.php` prints only `publish` posts, unless the user has `read_post` on that post.
- **How to:** nothing to do.

## 25. ❌ Issue: CSS injection through block attributes
- **Where:**
  - `src/blocks/code-highlight/Style.js` builds `<style dangerouslySetInnerHTML={{ __html: … }}>` with **raw** attribute values. Examples:
    - `color: ${ headerTextColor.color };`
    - `width: ${ copyIconSize?.desktop }px;`
    - `width:${ width?.desktop }; height: ${ height?.desktop … }`
    - `getBoxCSS(...)`, `getBackgroundCSS(headerBg)`, and the `getTypoCSS(...).googleFontLink` output
  - `../bpl-tools/utils/getCSS.js:20` (`isValidCSS`) doesn't sanitize the value. Upstream bpl-tools later added `sanitizeCSSValue`.
  - A user who can edit posts could save a value like `red;}</style><script>…` in the block's JSON. It would then be printed into the front-end `<style>` tag.
- **How to:**
  1. Add a small sanitize helper in `src/blocks/code-highlight/utils/` (no bpl-tools change). It should:
     - strip `<`, `>`, `{`, `}`, `;`, `\`
     - block `expression(` and `url(javascript:`
     - validate numbers with `parseFloat` and colors with a regex
  2. Wrap every interpolated value in `Style.js` with it, then rebuild.
  3. Optionally, also escape on the PHP side when the style is printed.

## 26. ⚠️ Partial: Shortcode renders any block without checking it
- **Where:** `includes/rootPlugin/ShortCode.php` loops over `parse_blocks()` of the `bch_block` post and calls `render_block()` on **every** block. It skips only unregistered `bch/*` blocks. The CPT is template-locked to `bch/code-highlight`, but content inserted another way (REST, import) would still render.
- **How to:** in the loop, render only blocks where `'bch/code-highlight' === $block['blockName']`, and skip everything else.

## 27. ✅ Solved: Requires PHP
- **Where:** `Requires PHP: 7.4` is in the header and the readme, and there is no newer syntax (`php -l` passes).
- **How to:** nothing to do.

## 28. ✅ Solved: Clean activation with `WP_DEBUG`
- **Where:** tested with free only, Pro first and free first (PHP 8.2, `WP_DEBUG` on): no notices, no output, no remote calls on activation.
- **How to:** nothing to do.

## 29. ✅ Solved: Demo iframes documented
- **Where:** bblockswp.com demos open in an iframe modal only on click (`../bpl-tools/Admin/Demos`), and the readme documents this.
- **Note:** reviewers prefer a link to an iframe. The current setup is allowed because it's documented.
- **How to:** nothing to do. (Optional: switch it to an external link.)

## 30. ✅ Solved: 404 links in the readme
- **Where:** all 30 readme URLs were checked:
  - 28 return HTTP 200.
  - `http://www.gnu.org/licenses/gpl-3.0.html` and `https://www.buymeacoffee.com/abuhayat` return **403**, because those sites block bots. Both load in a browser, so neither is a 404.
- **How to (optional):** change the GPL link to `https://www.gnu.org/licenses/gpl-3.0.html` (https).

## 31. ✅ Solved: Analytics collector endpoint
- **Where:** `Collector.php` was removed, and the old cron is cleared once.
- **How to:** nothing to do.

## 32. ❌ Issue: `template_lock => 'all'` on the post type
- **Where:** `includes/rootPlugin/Init.php:30-31`:
  ```php
  'template'      => [ [ 'bch/code-highlight' ] ],
  'template_lock' => 'all',
  ```
  This locks the editor for the `bch_block` post type, so users can't add, move or remove blocks.
- **How to:** remove `'template_lock' => 'all'`, or set it to `false` (or `'insert'` if you want to stop new blocks being added). Keep `'template'`, so new snippets still start with the Code Highlight block. Fix item 26 at the same time, so that only the code block renders in the shortcode.

---

## Fix order (suggested)
1. **No dashboard or bpl-tools change needed:**
   - 25: CSS sanitize in `Style.js`
   - 32: template_lock
   - 26: shortcode block filter
   - 22: `ABSPATH` in `*.asset.php` via a postbuild step
   - 11: `languages/` names
2. **Needs a bpl-tools or dashboard decision:**
   - 6: disabled Pro toggle
   - 23: notice hiding and editor CSS
   - 3: admin Google Fonts
   - 8: dead license CSS and isPremium code
3. **Before SVN:**
   - Stop `npm start`.
   - Stash or commit `icons.js`.
   - Run `npm run build`.
   - Zip via `.distignore`.
