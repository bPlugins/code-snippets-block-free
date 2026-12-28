/**
 * Babel step for this plugin's build only (see babel.config.js).
 *
 * Some parts of bpl-tools end up in the build although this plugin never uses them:
 *
 * - utils/common.js creates one SVGSanitizer when it loads. The minifier cannot know that this has no
 *   side effects, so the whole class, with a fetch() in it, was on every page with the block. Marked
 *   as pure it is dropped, because nothing here uses it.
 * - Admin/Pricing/Base.js has default trust badges (one with a padlock) and default questions about
 *   renewals. This plugin passes its own (pricingInfo in src/Admin/utils/data.js), so the defaults
 *   become empty lists and their texts leave the build and the .pot file.
 * - Admin/utils/video.js builds the YouTube address of a dashboard video. This plugin's dashboard has
 *   no video, so getVideoLink() returns nothing and no YouTube address is in the build.
 * - Admin/Pricing/Base.js and Admin/FeatureCompare/Base.js show tabs for the billing cycle ("Save 20%")
 *   when a plan has more than one. This plugin's plans are one-time payments only, so the tabs never
 *   show; they leave the build. Before selling monthly or yearly plans, remove this step.
 *
 * It also adds the class "csbch-popover" to the popovers of the bpl-tools controls. The controls set
 * their class name themselves, and every bPlugins block uses the same one; with its own class the CSS of
 * this block reaches only its own popovers (tools/postcss-scope-bpl-editor.js).
 *
 * bpl-tools itself is not changed. When an update of it no longer has these parts in this form, the
 * build stops with a message instead of quietly shipping them again.
 */
const COMMON = /[\\/]bpl-tools[\\/]utils[\\/]common\.js$/;
const PRICING = /[\\/]bpl-tools[\\/]Admin[\\/]Pricing[\\/]Base\.js$/;
const VIDEO = /[\\/]bpl-tools[\\/]Admin[\\/]utils[\\/]video\.js$/;
const COMPARE = /[\\/]bpl-tools[\\/]Admin[\\/]FeatureCompare[\\/]Base\.js$/;
const CONTROLS = /[\\/]bpl-tools[\\/]Components[\\/]/;
const POPOVER = 'bPlDropdownPopover';
const DEFAULTS = [ 'customTrustBadges', 'customFaqs' ];

module.exports = ( { types: t } ) => ( {
	name: 'csb-drop-unused-bpl',
	visitor: {
		Program( path, state ) {
			const file = state.filename || '';
			const isCommon = COMMON.test( file );

			const isVideo = VIDEO.test( file );
			const isPricing = PRICING.test( file );
			const isCompare = COMPARE.test( file );

			if ( CONTROLS.test( file ) ) {
				path.traverse( {
					JSXAttribute( { node } ) {
						if ( 'contentClassName' === node.name.name && POPOVER === node.value?.value ) {
							node.value = t.stringLiteral( `${ POPOVER } csbch-popover` );
						}
					},
				} );
				return;
			}

			if ( ! isCommon && ! isVideo && ! isPricing && ! isCompare ) {
				return;
			}

			let found = 0;

			path.traverse( {
				VariableDeclarator( { node } ) {
					if ( isVideo && t.isIdentifier( node.id, { name: 'getVideoLink' } ) ) {
						node.init = t.arrowFunctionExpression( [], t.stringLiteral( '' ) );
						found++;
					}
					// "Save 20%", shown only in those tabs.
					if ( isPricing && t.isIdentifier( node.id, { name: 'annualSavingsLabel' } ) ) {
						node.init = t.stringLiteral( '' );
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
					// {cycles.length > 1 && <div …>}
					if (
						( isPricing || isCompare ) &&
						'&&' === node.operator &&
						t.isJSXElement( node.right ) &&
						t.isBinaryExpression( node.left, { operator: '>' } ) &&
						t.isMemberExpression( node.left.left ) &&
						t.isIdentifier( node.left.left.object, { name: 'cycles' } )
					) {
						node.left = t.booleanLiteral( false );
						node.right = t.nullLiteral();
						found++;
					}
					if (
						isPricing &&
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

			if ( found !== ( isPricing ? DEFAULTS.length + 2 : 1 ) ) {
				throw path.buildCodeFrameError(
					'tools/babel-plugin-drop-unused-bpl.js no longer matches this file of bpl-tools. Update that step.'
				);
			}
		},
	},
} );
