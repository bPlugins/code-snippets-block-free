/**
 * PostCSS step for this plugin's build only (see webpack.config.js).
 *
 * The block settings and the dashboard import stylesheets of bpl-tools, which
 * other plugins share, so they hold rules for parts this plugin does not have.
 * Some editor rules also reach WordPress's own editor on every post, because the
 * editor stylesheet of a block loads on every editor screen. As this plugin is
 * built, this step changes them:
 *
 * - Editor (Components/style.scss), dropped: the editor width override, the
 *   full-align width (WordPress already sets it), the dashicon margin on every
 *   icon button, the sale notice (.onSale), the block icon color
 *   (svg.bPlBlockIcon), which this plugin's icon does not use but which recolored
 *   the icons of other bPlugins blocks, and the calendar of a date picker
 *   (.CalendarDay).
 * - Editor, scoped: the spacing helpers (.mt10, .gap5, ...) apply only inside the
 *   block sidebar, popovers and modals, where the bpl-tools controls use them.
 *   Not narrowed further on purpose: WordPress prints popovers and modals outside
 *   the block sidebar, with no class of this plugin around them, so a tighter
 *   scope would take the spacing away from the controls in existing blocks.
 * - Dashboard (Admin/): the on/off switches, "Activate All" buttons and save
 *   messages of the block manager, the Blocks card, the Pro ad, the video window, the demo gallery, and the
 *   loading states and license switcher of the pages that request their plans.
 *   This plugin has one block, always on, and its plans ship with it.
 *
 * Before using one of these parts of bpl-tools, remove its class from the list,
 * or it shows unstyled. bpl-tools itself is not changed.
 */

const EDITOR = /bpl-tools[\\/]Components[\\/]style\.scss$/;

// Sass has already merged bpl-tools' Admin/style.scss into dashboard.scss.
const DASHBOARD =
	/(?:bpl-tools[\\/]Admin[\\/].+|src[\\/]Admin[\\/]dashboard)\.scss$/;

const EDITOR_DROP = new RegExp(
	[
		'^\\.edit-post-visual-editor\\s+\\.editor-styles-wrapper$',
		'^\\.block-editor-block-list__block\\[data-align=[\'"]?full[\'"]?\\]$',
		'^\\.wp-block\\[data-align=[\'"]?full[\'"]?\\]$',
		'^\\.components-button\\.has-icon\\s+\\.dashicon$',
		'^\\.bPlInspectorInfo\\s+\\.onSale(\\s|$)',
		'svg\\.bPlBlockIcon$',
		'\\.CalendarDay',
	].join( '|' )
);

const UTILITY = /^\.(gap|mt|mb|ml|mr)\d+$/;

const SCOPES = [
	'.block-editor-block-inspector',
	'.components-popover',
	'.components-modal__frame',
];

const DASHBOARD_DROP = new RegExp(
	`\\.(?:${ [
		'bPlDashboardContainer',
		'bPlDashboardButtons',
		'bPlDashboardBlocksToast',
		'bPlVideoModal',
		'bPlDashboardWelcomeProAds',
		'bPlDashboardBlocksCard',
		'toggleSwitch',
		'activeAllBtn',
		'deActiveAllBtn',
		'blocksGroup',
		'bPlDashboardDemosGallery',
		'toolbar \\.actions',
		'bPlDashboardPricingLoading',
		'pricingLoadingSpinner',
		'pricingLicenseSwitcher',
		'pricingLicenseBtn',
		'pricingMultiPlanFeatures',
		'pricingFeatureCheck',
		'bPlDashboardFeatureCompareLoading',
		'fcSpinner',
	].join( '|' ) })(?![\\w-])`
);

// Animations used only by the rules above.
const KEYFRAMES_DROP =
	/^(?:bPlToastSlideInUp|bPlVideoFadeIn|bPlVideoPop|bplPricingSpin|bplFeatureCompareSpin)$/;

const isKeyframes = ( node ) =>
	'atrule' === node?.type && /keyframes$/i.test( node.name );

const plugin = () => ( {
	postcssPlugin: 'csb-drop-unused-bpl-css',
	Once( root ) {
		const file = root.source?.input?.file || '';
		const isDashboard = DASHBOARD.test( file );

		if ( ! isDashboard && ! EDITOR.test( file ) ) {
			return;
		}

		const drop = isDashboard ? DASHBOARD_DROP : EDITOR_DROP;

		root.walkRules( ( rule ) => {
			if ( isKeyframes( rule.parent ) ) {
				return;
			}
			// A :where( .a, .b ) list also names parts that are used: look past it.
			const selectors = rule.selectors.filter(
				( s ) =>
					! drop.test(
						s.trim().replace( /:where\([^)]*\)/g, '' )
					)
			);

			if ( ! selectors.length ) {
				rule.remove();
			} else if (
				! isDashboard &&
				selectors.some( ( s ) => UTILITY.test( s ) )
			) {
				rule.selectors = selectors.flatMap( ( s ) =>
					UTILITY.test( s )
						? SCOPES.map( ( scope ) => `${ scope } ${ s }` )
						: [ s ]
				);
			} else if ( selectors.length !== rule.selectors.length ) {
				rule.selectors = selectors;
			}
		} );

		if ( isDashboard ) {
			root.walkAtRules( ( rule ) => {
				if (
					isKeyframes( rule ) &&
					KEYFRAMES_DROP.test( rule.params )
				) {
					rule.remove();
				}
			} );
		}

		// Media queries that are empty now.
		root.walkAtRules( 'media', ( rule ) => {
			if ( ! rule.nodes?.length ) {
				rule.remove();
			}
		} );
	},
} );

plugin.postcss = true;

module.exports = plugin;
