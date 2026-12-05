const defaultConfig = require( '@wordpress/scripts/config/webpack.config' );
const ESLintPlugin = require( 'eslint-webpack-plugin' );
const TerserPlugin = require( 'terser-webpack-plugin' );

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

module.exports = {
	...defaultConfig,
	entry: {
		...defaultConfig.entry(),
		shortcode: './src/shortcode/shortcode.js',
		'admin-dashboard': './src/Admin/dashboard.js',
	},
	module: {
		...defaultConfig.module,
		rules: [
			...defaultConfig.module.rules,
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
	plugins: [ ...plugins, new ESLintPlugin( { exclude: [ 'node_modules', 'src/bpl-tools' ] } ) ],
	optimization: {
		minimizer: [ minifyJs ],
	},
};
