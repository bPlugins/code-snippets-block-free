const defaultConfig = require( '@wordpress/scripts/config/webpack.config' );
const ESLintPlugin = require( 'eslint-webpack-plugin' );
const TerserPlugin = require( 'terser-webpack-plugin' );
const path = require( 'path' );

const plugins = defaultConfig.plugins.filter( ( p ) => {
	if (
		Object.values( p ).length === 2 &&
		Object.values( p )?.[ 1 ][ 'filename' ] &&
		Object.values( p )?.[ 1 ][ 'filename' ] === '[name]-rtl.css'
	) {
		return false;
	}
	return true;
} );

/**
 * Minifier (same setup as faq-and-answers).
 *
 * `optimization` below replaces wp-scripts' own, so its Terser options are
 * repeated here: keep the `translators:` comments that `npm run i18n-pot`
 * reads from build/, and never mangle the i18n function names.
 * max_line_len wraps the minified output between statements so the plugin
 * review scanner does not skip a file for having one endless line.
 */
const minifyJs = new TerserPlugin( {
	parallel: true,
	terserOptions: {
		format: {
			comments: /translators:/i,
			max_line_len: 500,
		},
		compress: {
			passes: 2,
		},
		mangle: {
			reserved: [ '__', '_n', '_nx', '_x' ],
		},
	},
	extractComments: false,
} );

/**
 * Adds tools/postcss-scope-bpl-editor.js after wp-scripts' own PostCSS plugins:
 * it leaves out the bpl-tools rules this plugin does not use, and keeps the rest
 * of bpl-tools' editor CSS from restyling WordPress's editor on every post.
 */
const scopeBplEditorCss = require( './tools/postcss-scope-bpl-editor' );

// Limits the imported highlight.js themes to this plugin's block (see the file for why).
const scopeHljsCss = require( './tools/postcss-scope-hljs' );

// Lets `wp i18n make-pot` read the bundles (see the file for why).
const RegexBracketEscapePlugin = require( './tools/regex-bracket-escape-plugin' );

const withScopedCss = ( rules ) =>
	rules.map( ( rule ) =>
		! Array.isArray( rule.use )
			? rule
			: {
					...rule,
					use: rule.use.map( ( use ) =>
						use?.loader?.includes( 'postcss-loader' ) &&
						Array.isArray( use.options?.postcssOptions?.plugins )
							? {
									...use,
									options: {
										...use.options,
										postcssOptions: {
											...use.options.postcssOptions,
											plugins: [
												...use.options.postcssOptions
													.plugins,
												scopeBplEditorCss(),
												scopeHljsCss(),
											],
										},
									},
							  }
							: use
					),
			  }
	);

/**
 * Adds a direct-access guard to every generated *.asset.php file. wp-scripts
 * writes them as "<?php return array(...);". WordPress includes them, where
 * ABSPATH is always defined, so nothing changes when they are used; a direct
 * request to the file now just exits.
 */
class AssetPhpGuardPlugin {
	apply( compiler ) {
		const { Compilation, sources } = compiler.webpack;
		const GUARD = "<?php if ( ! defined( 'ABSPATH' ) ) { exit; }";

		compiler.hooks.thisCompilation.tap( 'AssetPhpGuardPlugin', ( compilation ) => {
			compilation.hooks.processAssets.tap(
				{
					name: 'AssetPhpGuardPlugin',
					stage: Compilation.PROCESS_ASSETS_STAGE_REPORT,
				},
				( assets ) => {
					Object.keys( assets )
						.filter( ( file ) => file.endsWith( '.asset.php' ) )
						.forEach( ( file ) => {
							const code = assets[ file ].source().toString();
							if ( code.includes( "defined( 'ABSPATH' )" ) || ! code.startsWith( '<?php' ) ) {
								return;
							}
							compilation.updateAsset(
								file,
								new sources.RawSource( GUARD + code.slice( 5 ) )
							);
						} );
				}
			);
		} );
	}
}

module.exports = {
	...defaultConfig,
	entry: {
		...defaultConfig.entry(),
		shortcode: './src/shortcode/shortcode.js',
		'admin-dashboard': './src/Admin/dashboard.js',
	},
	resolve: {
		...defaultConfig.resolve,
		// bpl-tools imports these too. Point every import at this plugin's own
		// copy, so the bundle holds one version of each (the one in package.json)
		// and the build does not depend on a node_modules folder inside bpl-tools.
		alias: {
			...( defaultConfig.resolve?.alias || {} ),
			immer$: path.resolve( __dirname, 'node_modules/immer' ),
			'react-router-dom$': path.resolve( __dirname, 'node_modules/react-router-dom' ),
			'react-router$': path.resolve( __dirname, 'node_modules/react-router' ),
		},
	},
	module: {
		...defaultConfig.module,
		rules: [
			...withScopedCss( defaultConfig.module.rules ),
			// Same build on Windows, Linux and macOS (see the file for why).
			{
				test: /\.svg$/,
				enforce: 'pre',
				loader: path.resolve( __dirname, 'tools/svg-lf-loader.js' ),
			},
			// The line numbers style only the block's own tables (see the file for why).
			{
				test: /[\\/]highlightjs-line-numbers\.js[\\/]src[\\/]highlightjs-line-numbers\.js$/,
				loader: path.resolve( __dirname, 'tools/line-numbers-loader.js' ),
			},
			{
				// bpl-tools has no "sideEffects" in its package.json, so webpack keeps
				// every re-export of Components/index.js, even unused ones. That pulled
				// IconLibrary (~3 MB of Font Awesome / Bootstrap icon JSON) and the Ace
				// code editor (CustomCodeEditor) into every block bundle, although no
				// block here uses them. Marking only this barrel side-effect free lets
				// webpack drop the unused exports, for this build only; bpl-tools
				// itself and the other plugins that use it are unaffected.
				test: /[\\/]bpl-tools[\\/]Components[\\/]index\.js$/,
				sideEffects: false,
			},
		],
	},
	plugins: [
		...plugins,
		new ESLintPlugin( { exclude: [ 'node_modules' ] } ),
		new AssetPhpGuardPlugin(),
		new RegexBracketEscapePlugin(),
	],
	optimization: {
		minimizer: [ minifyJs ],
	},
};
