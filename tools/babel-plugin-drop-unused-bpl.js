/**
 * Babel step for this plugin's build only (see babel.config.js).
 *
 * Three parts of bpl-tools end up in the build although this plugin never uses them:
 *
 * - utils/common.js creates one SVGSanitizer when it loads. The minifier cannot know that this has no
 *   side effects, so the whole class, with a fetch() in it, was on every page with the block. Marked
 *   as pure it is dropped, because nothing here uses it.
 * - Admin/Pricing/Base.js has default trust badges (one with a padlock) and default questions about
 *   renewals. This plugin passes its own (pricingInfo in src/Admin/utils/data.js), so the defaults
 *   become empty lists and their texts leave the build and the .pot file.
 * - Admin/utils/video.js builds the YouTube address of a dashboard video. This plugin's dashboard has
 *   no video, so getVideoLink() returns nothing and no YouTube address is in the build.
 *
 * bpl-tools itself is not changed. When an update of it no longer has these parts in this form, the
 * build stops with a message instead of quietly shipping them again.
 */
const COMMON = /[\\/]bpl-tools[\\/]utils[\\/]common\.js$/;
const PRICING = /[\\/]bpl-tools[\\/]Admin[\\/]Pricing[\\/]Base\.js$/;
const VIDEO = /[\\/]bpl-tools[\\/]Admin[\\/]utils[\\/]video\.js$/;
const DEFAULTS = [ 'customTrustBadges', 'customFaqs' ];

module.exports = ( { types: t } ) => ( {
	name: 'csb-drop-unused-bpl',
	visitor: {
		Program( path, state ) {
			const file = state.filename || '';
			const isCommon = COMMON.test( file );

			const isVideo = VIDEO.test( file );

			if ( ! isCommon && ! isVideo && ! PRICING.test( file ) ) {
				return;
			}

			let found = 0;

			path.traverse( {
				VariableDeclarator( { node } ) {
					if ( isVideo && t.isIdentifier( node.id, { name: 'getVideoLink' } ) ) {
						node.init = t.arrowFunctionExpression( [], t.stringLiteral( '' ) );
						found++;
					}
				},
				NewExpression( { node } ) {
					if ( isCommon && t.isIdentifier( node.callee, { name: 'SVGSanitizer' } ) ) {
						t.addComment( node, 'leading', '#__PURE__' );
						found++;
					}
				},
				LogicalExpression( { node } ) {
					if (
						! isCommon &&
						'||' === node.operator &&
						t.isIdentifier( node.left ) &&
						DEFAULTS.includes( node.left.name ) &&
						t.isArrayExpression( node.right )
					) {
						node.right = t.arrayExpression( [] );
						found++;
					}
				},
			} );

			if ( found !== ( isCommon || isVideo ? 1 : DEFAULTS.length ) ) {
				throw path.buildCodeFrameError(
					'tools/babel-plugin-drop-unused-bpl.js no longer matches this file of bpl-tools. Update that step.'
				);
			}
		},
	},
} );
