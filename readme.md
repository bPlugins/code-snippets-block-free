# Code Snippets Block

Source code of the **Code Snippets Block** WordPress plugin. The plugin adds a syntax-highlighted code block with a copy button, themes and shortcode support to the block editor.

- WordPress.org: https://wordpress.org/plugins/code-snippets-block/
- Product page: https://bplugins.com/products/code-snippets-block/
- License: GPLv3 or later

The plugin on WordPress.org ships compiled JavaScript and CSS in `build/`. This repository holds their human-readable source and the build configuration, so you can read, build, change or fork it.

## Where the compiled files come from

| Compiled file (in the plugin) | Source (in this repository) | What it is |
|---|---|---|
| `build/blocks/code-highlight/index.js`, `index.css` | `src/blocks/code-highlight/` | The Code Snippets block (`bch/code-highlight`) in the editor |
| `build/blocks/code-highlight/view.js`, `view.css` | `src/blocks/code-highlight/` | The same block on the front end |
| `build/admin-dashboard.js`, `admin-dashboard.css` | `src/Admin/`, `src/Components/` | The Code Snippets → Demo & Help dashboard |
| `build/shortcode.js`, `shortcode.css` | `src/shortcode/` | The shortcode copy helper on the Code Snippets list |

`tools/` holds the build steps: `svg-lf-loader.js` gives inlined SVG files the same line endings on every system, `postcss-scope-hljs.js` limits the highlight.js themes to this block, `babel-plugin-pure-icons.js` lets the build drop shared icons this plugin does not use, `babel-plugin-drop-unused-bpl.js` leaves out three parts of the shared components this plugin does not use, `postcss-scope-bpl-editor.js` keeps the editor styles of the shared components scoped inside this block, and `regex-bracket-escape-plugin.js` writes lone `]`, `{` and `}` in regular expressions as `\]`, `\{` and `\}` (same meaning) so `wp i18n make-pot` can parse the bundles and extract every string.

The source also imports **bpl-tools**, the bPlugins component library. It provides the block controls and the dashboard's Header, Welcome, Demos, Settings, Pricing, Feature Comparison and Our Plugins pages. It is GPL-2.0-or-later and compiled into `build/`. Source: [github.com/bPlugins/bpl-tools](https://github.com/bPlugins/bpl-tools).

These libraries are compiled into `build/` from their npm packages, unmodified (see `src/blocks/code-highlight/utils/hljs.js`):

- [highlight.js](https://github.com/highlightjs/highlight.js) 11.12.0 (BSD-3-Clause): the core, the languages the block offers and three themes
- [highlightjs-line-numbers.js](https://github.com/wcoder/highlightjs-line-numbers.js) 2.9.1 (MIT)

## Build

Requirements: Node.js 18 or newer, and a WordPress install to put the folders in.

```bash
cd wp-content/plugins

# This plugin
git clone https://github.com/bPlugins/code-snippets-block-free.git code-snippets-block

# bpl-tools must sit next to it, in wp-content/plugins/bpl-tools
git clone --branch v3.1.2 https://github.com/bPlugins/bpl-tools.git

cd code-snippets-block
npm ci
npm run clean:cache
npm run build
```

bpl-tools needs no `npm install` of its own. `webpack.config.js` points immer and React Router at this plugin's copies, so the build has one version of each.

The build runs on [@wordpress/scripts](https://www.npmjs.com/package/@wordpress/scripts) (webpack). See `package.json`, `webpack.config.js` and `babel.config.js`.

### npm scripts

| Command | What it does |
|---|---|
| `npm run start` | Development build that rebuilds on every change (unminified, with source maps). Don't ship it. |
| `npm run build` | Production build into `build/` |
| `npm run lint` | ESLint on `src/` |
| `npm run i18n` | Regenerates `languages/code-snippets-block.pot` (needs WP-CLI) |
| `npm run check` | Looks for problems found in earlier plugin reviews. Run it after `npm run build`; add `-- --release` after pushing the tag |
| `npm run bundle` | Lint, clean cache, production build, `.pot` and `npm run check` in one go |

## Release package

The WordPress.org release contains only what the plugin needs to run:

```
build/             compiled block, dashboard and shortcode files
includes/          PHP classes
languages/         translation template
code-snippets-block.php
readme.txt
uninstall.php
```

`.distignore` lists everything that stays out of the release: `src/`, `tools/`, `assets/image/` (build input only; the build copies the images into `build/images/`), `node_modules/`, the npm and webpack config files, and source maps.

## External services

The plugin contacts no external service when it is installed and active. Google Fonts loads only after an administrator turns it on, and the dashboard's demo and checkout links open only when someone clicks them. The "External Services" section of [`readme.txt`](readme.txt) lists each service with its terms and privacy policy.

## Bugs and contributions

Open an issue or a pull request here, or get support at https://bplugins.com/support/.
