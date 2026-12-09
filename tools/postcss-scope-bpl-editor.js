/**
 * PostCSS step for this plugin's build only (see webpack.config.js).
 *
 * bpl-tools' Components/style.scss, which the block settings import, has a few
 * rules that reach WordPress's own editor on every post, not only where this
 * block is used. The editor stylesheet of a block loads on every editor screen,
 * so this step changes them as this plugin is built:
 *
 * - Dropped: the editor width override, the full-align width (WordPress already
 *   sets it) and the dashicon margin on every icon button.
 * - Scoped: the spacing helpers (.mt10, .gap5, ...) apply only inside the block
 *   sidebar, popovers and modals, where the bpl-tools controls use them.
 *
 * bpl-tools itself is not changed, and other files are left alone.
 */

const SOURCE = /bpl-tools[\\/]Components[\\/]style\.scss$/;

const DROP = [
	/^\.edit-post-visual-editor\s+\.editor-styles-wrapper$/,
	/^\.block-editor-block-list__block\[data-align=['"]?full['"]?\]$/,
	/^\.wp-block\[data-align=['"]?full['"]?\]$/,
	/^\.components-button\.has-icon\s+\.dashicon$/,
];

const UTILITY = /^\.(gap|mt|mb|ml|mr)\d+$/;

const SCOPES = [
	'.block-editor-block-inspector',
	'.components-popover',
	'.components-modal__frame',
];

const plugin = () => ( {
	postcssPlugin: 'csb-scope-bpl-editor-css',
	Once( root ) {
		const file = root.source?.input?.file || '';

		if ( ! SOURCE.test( file ) ) {
			return;
		}

		root.walkRules( ( rule ) => {
			if ( 'atrule' === rule.parent?.type && /keyframes$/i.test( rule.parent.name ) ) {
				return;
			}

			const selectors = rule.selectors
				.map( ( s ) => s.trim() )
				.filter( ( s ) => ! DROP.some( ( re ) => re.test( s ) ) );

			if ( ! selectors.length ) {
				rule.remove();
				return;
			}

			rule.selectors = selectors.flatMap( ( s ) =>
				UTILITY.test( s ) ? SCOPES.map( ( scope ) => `${ scope } ${ s }` ) : [ s ]
			);
		} );
	},
} );

plugin.postcss = true;

module.exports = plugin;
