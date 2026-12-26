/**
 * PostCSS step for this plugin's build only (see webpack.config.js).
 *
 * The highlight.js themes the block imports (github, atom-one-dark and
 * monokai-sublime) style every ".hljs" element on a page, so they also recolored
 * code that a theme or another plugin highlights. This step limits them to this
 * plugin's block.
 *
 * :where() adds no specificity, so inside the block every rule wins or loses
 * exactly as before and saved blocks look the same. Do not replace it with a
 * plain class: that would make these rules stronger than some of the block's own
 * theme colors and than custom CSS that site owners wrote.
 */
const SOURCE = /highlight\.js[\\/]styles[\\/][^\\/]+\.css$/;
const SCOPE = ':where(.wp-block-bch-code-highlight)';

const plugin = () => ( {
	postcssPlugin: 'csb-scope-hljs-css',
	Once( root ) {
		if ( ! SOURCE.test( root.source?.input?.file || '' ) ) {
			return;
		}

		root.walkRules( ( rule ) => {
			if ( 'atrule' === rule.parent?.type && /keyframes$/i.test( rule.parent.name ) ) {
				return;
			}
			rule.selectors = rule.selectors.map( ( s ) => `${ SCOPE } ${ s.trim() }` );
		} );
	},
} );

plugin.postcss = true;

module.exports = plugin;
