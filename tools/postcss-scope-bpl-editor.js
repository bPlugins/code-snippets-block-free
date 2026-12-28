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
 *   the icons of other bPlugins blocks, the calendar of a date picker
 *   (.CalendarDay), and the rules for controls this block does not have.
 * - Editor, scoped: the spacing helpers (.mt10, .mb5, ...) apply only inside this
 *   plugin's settings (.csbchTabPanel) and the popovers its controls open
 *   (.csbch-popover, added by tools/babel-plugin-drop-unused-bpl.js), which
 *   WordPress prints outside the sidebar.
 * - Editor, scoped: every other rule too. Other bPlugins blocks print the same
 *   class names (.bPlPanelBody, .bPlDropdownPopover, ...), so their settings were
 *   restyled. The scope is in :where(), which adds no specificity: in this block's
 *   settings every rule wins or loses exactly as before.
 * - Editor, renamed: the animation of the device switcher, so it cannot clash
 *   with the one of another plugin that bundles bpl-tools.
 * - Dashboard (Admin/): the on/off switches, "Activate All" buttons and save
 *   messages of the block manager, the Blocks card, the Pro ad, the video window, the demo gallery, and the
 *   loading states and license switcher of the pages that request their plans.
 *   This plugin has one block, always on, and its plans ship with it.
 *
 * Before using one of these parts of bpl-tools, remove its class from the list,
 * or it shows unstyled. bpl-tools itself is not changed.
 */

const EDITOR = /bpl-tools[\\/]Components[\\/](?!Button[\\/]).+\.scss$/;

// Sass has already merged bpl-tools' Admin/style.scss into dashboard.scss. Only the dashboard uses Button.
const DASHBOARD =
	/(?:bpl-tools[\\/](?:Admin|Components[\\/]Button)[\\/].+|src[\\/]Admin[\\/]dashboard)\.scss$/;

const EDITOR_DROP = new RegExp(
	[
		'^\\.edit-post-visual-editor\\s+\\.editor-styles-wrapper$',
		'^\\.block-editor-block-list__block\\[data-align=[\'"]?full[\'"]?\\]$',
		'^\\.wp-block\\[data-align=[\'"]?full[\'"]?\\]$',
		'^\\.components-button\\.has-icon\\s+\\.dashicon$',
		'^\\.bPlInspectorInfo\\s+\\.onSale(\\s|$)',
		'svg\\.bPlBlockIcon$',
		'\\.CalendarDay',
		// Sizes of the settings tabs this block does not use.
		'\\.bPlTabPanel\\.(?:small|mini)(?![\\w-])',
		// Parts of bpl-tools, or of WordPress inside them, that no setting of this block shows.
		`\\.(?:${ [
			'components-datetime[\\w-]*',
			'components-checkbox-control[\\w-]*',
			'components-radio-control[\\w-]*',
			'components-toggle-group-control[\\w-]*',
			'components-form-token-field[\\w-]*',
			'components-notice[\\w-]*',
			// Class names WordPress generates in its development build only.
			'css-[a-z0-9]+-[A-Za-z]+',
			'bPlNowEditing',
			'bPlInspectorInfo',
			'bPlAutoTab',
			'bPlToolbar',
			'bPlCustomPopover[A-Za-z]*',
			'bPlColorPopover',
			'bPlMediaPlaceholder',
			'bPlMediaArea',
			'bplItemTitle',
			'helpTooltip',
			'helpItem',
			'rateUs',
			'flex[1-6]',
		].join( '|' ) })(?![\\w-])`,
	].join( '|' )
);

const UTILITY = /^\.(gap|mt|mb|ml|mr)\d+$/;

// The spacing helpers the controls of this block use; the others are dropped.
const UTILITY_USED = [ '.mt5', '.mt10', '.mt20', '.mb5' ];

const SCOPES = [
	'.csbchTabPanel',
	'.csbch-popover',
];

/**
 * Limits one selector of bpl-tools to this plugin's settings and popovers.
 *
 * @param {string} s Selector.
 * @return {string[]} Selectors.
 */
const scopeSelector = ( s ) => {
	if ( UTILITY.test( s ) ) {
		return SCOPES.map( ( scope ) => `${ scope } ${ s }` );
	}
	// These two classes are on the same element as the scope, not inside it.
	const own = s.match( /^\.(bPlTabPanel|bPlDropdownPopover)(?![\w-])/ );
	if ( own ) {
		const scope = SCOPES[ 'bPlTabPanel' === own[ 1 ] ? 0 : 1 ];
		return [ `${ own[ 0 ] }:where(${ scope })${ s.slice( own[ 0 ].length ) }` ];
	}
	return [ `:where(${ SCOPES.join( ', ' ) }) ${ s }` ];
};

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
		// Billing cycle tabs: every plan is a one-time payment.
		'pricingCycle(?:Wrap)?',
		'pricingSave',
		'fcCycle(?:Wrap)?',
		'fcSave',
		'videoBtn',
		// The play button on the Welcome picture: this dashboard has no video.
		'playBtn',
		'bannerCaption',
		// Button looks no page of this dashboard uses.
		'variant-danger',
		'variant-secondary',
		'bPlButton[\\w.-]*\\.(?:white|outline)',
		'size-(?:small|medium)',
	].join( '|' ) })(?![\\w-])`
);

// Animations used only by the rules above.
const KEYFRAMES_DROP =
	/^(?:bPlToastSlideInUp|bPlVideoFadeIn|bPlVideoPop|bplPricingSpin|bPlVideoBtnSlideInRight|bPlVideoBtnSlideInLeft|bplFeatureCompareSpin)$/;

// Old name => new name, in the editor stylesheet.
const KEYFRAMES_RENAME = { bPlDeviceControlReveal: 'csbchDeviceReveal' };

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
					( isDashboard ||
						! UTILITY.test( s ) ||
						UTILITY_USED.includes( s ) ) &&
					! drop.test(
						s.trim().replace( /:where\([^)]*\)/g, '' )
					)
			);

			if ( ! selectors.length ) {
				rule.remove();
			} else if ( ! isDashboard ) {
				rule.selectors = selectors.flatMap( ( s ) =>
					scopeSelector( s.trim() )
				);
			} else if ( selectors.length !== rule.selectors.length ) {
				rule.selectors = selectors;
			}
		} );

		if ( ! isDashboard ) {
			Object.entries( KEYFRAMES_RENAME ).forEach( ( [ from, to ] ) => {
				const name = new RegExp( `\\b${ from }\\b`, 'g' );

				root.walkAtRules( ( rule ) => {
					if ( isKeyframes( rule ) ) {
						rule.params = rule.params.replace( name, to );
					}
				} );
				root.walkDecls( /^(-webkit-)?animation(-name)?$/, ( decl ) => {
					decl.value = decl.value.replace( name, to );
				} );
			} );
		}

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
