import { __ } from '@wordpress/i18n';
import blocks from './blocks';
import images from '../../../assets/image/code-preview.svg';
import logo from '../../../assets/image/icon-128x128.png';

// Theme screenshots for the Demos page. They ship with the plugin (assets/image/demos),
// so nothing is loaded from a remote server.
import theme1 from '../../../assets/image/demos/theme-1.png';
import theme2 from '../../../assets/image/demos/theme-2.png';
import theme3 from '../../../assets/image/demos/theme-3.png';
import theme4 from '../../../assets/image/demos/theme-4.png';
import theme5 from '../../../assets/image/demos/theme-5.png';
import theme6 from '../../../assets/image/demos/theme-6.png';
import theme7 from '../../../assets/image/demos/theme-7.png';
import theme8 from '../../../assets/image/demos/theme-8.png';
import theme9 from '../../../assets/image/demos/theme-9.png';
import theme10 from '../../../assets/image/demos/theme-10.png';
import theme11 from '../../../assets/image/demos/theme-11.png';
import theme12 from '../../../assets/image/demos/theme-12.png';
import {
	codeIcon,
	codeTabsIcon,
	terminalIcon,
	remoteEmbedIcon,
	codeStepsIcon,
	codeDiffIcon,
	playgroundIcon,
	diagramIcon,
	snapshotIcon,
	apiTryitIcon,
	annotationsIcon,
	explainIcon,
	pythonIcon,
	screencastIcon,
	jsonViewerIcon,
	regexIcon,
	spotlightIcon,
	shortcodeTabIcon,
	gutenbergTabIcon,
	elementorTabIcon,
	themeTabIcon,
} from './icons';

const slug = 'code-snippets-block';

const themeNames = [
	__( 'Solid', 'code-snippets-block' ),
	__( 'Dark', 'code-snippets-block' ),
	__( 'Tomorrow', 'code-snippets-block' ),
	__( 'Solarized Light', 'code-snippets-block' ),
	__( 'Twilight', 'code-snippets-block' ),
	__( 'Porple', 'code-snippets-block' ),
];

export const dashboardInfo = ( info ) => {
	const { version, adminUrl, settings = {} } = info;

	// admin_url() from PHP, so the link is right on multisite and with a moved wp-admin.
	const newSnippetUrl = adminUrl
		? `${ adminUrl }post-new.php?post_type=bch_block`
		: 'post-new.php?post_type=bch_block';

	return {
		allBlocks: blocks,
		adminUrl,
		name: 'Code Snippets Block',
		displayName:
			'Code Snippets Block - Embed Code with One-Click Copy Feature',
		description: __(
			'Show beautifully highlighted, copy-ready code across your posts and pages — no configuration required.',
			'code-snippets-block'
		),
		slug,
		version,
		settings,
		displayOurPlugins: true,
		media: {
			logo,
			thumbnail: images,
		},
		pages: {
			org: `https://wordpress.org/plugins/${ slug }/`,
			landing: `https://bplugins.com/products/${ slug }/`,
			pricing: `https://bplugins.com/products/${ slug }/pricing`,
		},
		freemius: {
			product_id: 24583,
			plan_id: 40827,
		},
		changelogs: [
			{
				version: '1.1.10 – 26 December, 2026',
				type: 'update',
				list: [
					'<strong>Security:</strong> Output text typed as code could run a script on the page (stored XSS, Contributor role and above). It is now printed as filtered HTML.',
					'<strong>Security:</strong> Colors, sizes and shadows saved in a block can no longer load a file from another site or change the whole page.',
					'<strong>Security:</strong> The REST API lists code snippets only to users who can edit posts.',
					'<strong>Fixed:</strong> The Demo & Help pages are no longer blank on WordPress versions such as 6.5.',
					'<strong>Fixed:</strong> Code keeps its indentation on the page and when it is copied.',
					'<strong>Fixed:</strong> Opening a post with the block no longer marks it as changed.',
					"<strong>Fixed:</strong> The block's code colors apply only inside the block.",
					'<strong>Update:</strong> New dashboard layout: the Blocks and Demos pages list the blocks and demos of the separate Pro plugin under their own heading.',
					'<strong>Update:</strong> The dashboard texts can be translated.',
				],
			},
			{
				version: '1.1.9 – 12 December, 2026',
				type: 'update',
				list: [
					'<strong>Update:</strong> The plugin now contains only its free features; Pro-only themes, settings and blocks were removed. Existing blocks keep working and fall back to a free theme.',
					'<strong>Update:</strong> Demo screenshots ship with the plugin. The Blocks page lists the blocks of the separate Pro plugin with a link, without switches.',
					'<strong>New:</strong> Settings page with "Load Google Fonts", off by default on every site. Until an administrator turns it on, nothing is loaded from Google and the block uses the theme\'s font.',
					'<strong>Update:</strong> Buy buttons open the checkout in a new tab; no checkout script is loaded.',
					'<strong>Removed:</strong> Code Analytics, the license screen and the sale banner.',
					'<strong>Removed:</strong> The usage-data opt-in. The plugin sends no usage data.',
					'<strong>Fixed:</strong> Plugin header declares Requires PHP 7.4.',
				],
			},
			{
				version: '1.1.8 – 2 December, 2026',
				type: 'new',
				list: [
					'<strong>Added:</strong> A seasonal sale page in the admin menu (removed in 1.1.9).',
				],
			},
			{
				version: '1.1.7 – 17 November, 2026',
				type: 'new',
				list: [
					'<strong>Added:</strong> A sale banner on the plugin dashboard (removed in 1.1.9).',
				],
			},
			{
				version: '1.1.6 – 15 November, 2026',
				type: 'new',
				list: [
					'<strong>New:</strong> Duplicate action for code snippets – a draft copy with all settings in one click.',
					'<strong>New:</strong> Copy statistics for code snippets (removed in 1.1.9).',
				],
			},
			{
				version: '1.1.5 - 13 July, 2026',
				type: 'update',
				list: [
					'Fixed plugin editor page install issue.',
					'Some Assets optimization and performance issue fixed.',
				],
			},
			{
				version: '1.1.4 – 12 July, 2026',
				type: 'update',
				list: [
					'Added dynamic assets loading.',
					'Fixed assets loading issues.',
				],
			},
			{
				version: '1.1.3 – 5 July, 2026',
				type: 'update',
				list: [
					'Updated all code blocks.',
					'Fixed plugin register issue.',
				],
			},
			{
				version: '1.1.2 – 29 June, 2026',
				type: 'update',
				list: [
					'Updated Dashboard for showcase blocks',
					'(Pro) Run Python (WASM) block and JSON Explorer block responsive issues fixed',
				],
			},
			{
				version: '1.1.0 – 23 June, 2026',
				type: 'update',
				list: [
					'(Pro) Added new 16 blocks, now part of the separate Pro plugin - Run Python (WASM), Code Screencast (Self-Typing), JSON Explorer, Regex Tester, Spotlight Code, Code Snapshot, API Try-It Console, Annotated Code, AI Code Explainer, Diagram as Code, Live Code Playground, Code Diff / Comparison, Multi-Tab Code Switcher, Terminal / Command Line, Remote Code Embed.',
					'Plugin title change and updated block title',
					'Updated Dashboard for showcase blocks',
					'performance issue fixed',
				],
			},
			{
				version: '1.0.3 – 14 Oct, 2025',
				type: 'update',
				list: [ 'remove extra double' ],
			},
			{
				version: '1.0.2 – 27 April, 2025',
				type: 'fix',
				list: [
					'border issues fixed',
					'Plugin title change, block title change and some assets updated',
				],
			},
			{
				version: '1.0.1 – 22 April, 2025',
				type: 'fix',
				list: [ 'Some issues fixed', 'assets added' ],
			},
			{
				version: '1.0.0',
				type: 'new',
				list: [ 'Initial Release' ],
			},
		],
		startButton: {
			label: __( 'Get Started', 'code-snippets-block' ),
			url: newSnippetUrl,
		},
	};
};

/** This plugin's own wording on the shared Feature Comparison page. */
export const featureCompareInfo = {
	ctaBanner: {
		title: __(
			'Get more with Code Snippets Block Pro',
			'code-snippets-block'
		),
	},
};

/**
 * Props of the Welcome page only.
 *
 * @param {string} adminUrl admin_url() from PHP.
 * @return {Object} Welcome props.
 */
export const welcomeInfo = ( adminUrl = '' ) => {
	const newSnippetUrl = `${ adminUrl }post-new.php?post_type=bch_block`;
	const snippetsUrl = `${ adminUrl }edit.php?post_type=bch_block`;

	return {
		// The six themes of this plugin.
		keywordsLabel: __( 'Themes', 'code-snippets-block' ),
		keywords: themeNames,
		changelogsLimit: 6,
		changelogsReadMoreLabel: __(
			'View More Changelogs',
			'code-snippets-block'
		),
		gettingStarted: {
			tabs: [
				{
					key: 'shortcode',
					label: __( 'ShortCode', 'code-snippets-block' ),
					icon: shortcodeTabIcon,
					steps: [
						{
							num: 1,
							title: __(
								'Create a Code Snippet',
								'code-snippets-block'
							),
							body: __(
								'Go to <code>Code Snippets &rarr; Add New</code>, build your snippet with the Code block, and publish.',
								'code-snippets-block'
							),
							link: {
								url: newSnippetUrl,
								label: __(
									'Add New Snippet',
									'code-snippets-block'
								),
							},
						},
						{
							num: 2,
							title: __(
								'Copy the Shortcode',
								'code-snippets-block'
							),
							body: __(
								'From the Code Snippets list, copy the <code>[csb_code id="…"]</code> shortcode for your snippet.',
								'code-snippets-block'
							),
							link: {
								url: snippetsUrl,
								label: __(
									'View All Snippets',
									'code-snippets-block'
								),
							},
						},
						{
							num: 3,
							title: __(
								'Paste It Anywhere',
								'code-snippets-block'
							),
							body: __(
								'Drop the shortcode into any post, page, widget area, or theme template to render your highlighted code.',
								'code-snippets-block'
							),
						},
					],
				},
				{
					key: 'gutenberg',
					label: __( 'Gutenberg', 'code-snippets-block' ),
					icon: gutenbergTabIcon,
					steps: [
						{
							num: 1,
							title: __(
								'Open the Block Editor',
								'code-snippets-block'
							),
							body: __(
								'Edit any post or page where you want your code snippet to appear.',
								'code-snippets-block'
							),
						},
						{
							num: 2,
							title: __(
								'Insert the Block',
								'code-snippets-block'
							),
							body: __(
								'Click <strong>+</strong> (Add block), search for <code>Code Snippets</code>, and insert it.',
								'code-snippets-block'
							),
						},
						{
							num: 3,
							title: __(
								'Configure Inline',
								'code-snippets-block'
							),
							body: __(
								'Paste your code, pick a theme, and tune options from the sidebar — every change previews live.',
								'code-snippets-block'
							),
						},
					],
				},
				{
					key: 'elementor',
					label: __( 'Elementor', 'code-snippets-block' ),
					icon: elementorTabIcon,
					steps: [
						{
							num: 1,
							title: __(
								'Create a Code Snippet first',
								'code-snippets-block'
							),
							body: __(
								'Build the snippet as a ShortCode entry — it carries the design across editors.',
								'code-snippets-block'
							),
							link: {
								url: newSnippetUrl,
								label: __(
									'Add New Snippet',
									'code-snippets-block'
								),
							},
						},
						{
							num: 2,
							title: __(
								'Open the Elementor Editor',
								'code-snippets-block'
							),
							body: __(
								'Edit any page in Elementor where you want the code snippet.',
								'code-snippets-block'
							),
						},
						{
							num: 3,
							title: __(
								'Use the ShortCode Widget',
								'code-snippets-block'
							),
							body: __(
								'Drop Elementor\'s ShortCode widget into a section and paste <code>[csb_code id="X"]</code> — your snippet renders instantly.',
								'code-snippets-block'
							),
						},
					],
				},
				{
					key: 'theme',
					label: __( 'Theme / PHP', 'code-snippets-block' ),
					icon: themeTabIcon,
					steps: [
						{
							num: 1,
							title: __(
								'Build the Snippet',
								'code-snippets-block'
							),
							body: __(
								'Create the ShortCode entry as usual, then copy its ID.',
								'code-snippets-block'
							),
							link: {
								url: snippetsUrl,
								label: __(
									'Manage Snippets',
									'code-snippets-block'
								),
							},
						},
						{
							num: 2,
							title: __(
								'Drop into a Template File',
								'code-snippets-block'
							),
							body: __(
								'In any theme template, call <code>echo do_shortcode(\'[csb_code id="123"]\');</code> where you want the code.',
								'code-snippets-block'
							),
						},
						{
							num: 3,
							title: __(
								'Style if Needed',
								'code-snippets-block'
							),
							body: __(
								'Wrap the call in your own container to control width, spacing, or background per template.',
								'code-snippets-block'
							),
						},
					],
				},
			],
		},
	};
};

export const demoInfo = {
	demos: [
		{
			icon: codeIcon,
			title: 'Code Block Theme',
			children: [
				{
					title: 'Default',
					type: 'image',
					url: theme1,
				},
				{
					title: 'Dark',
					type: 'image',
					url: theme2,
				},
				{
					title: 'Tomorrow',
					type: 'image',
					url: theme3,
				},
				{
					title: 'SolarizedLight',
					type: 'image',
					url: theme4,
				},
				{
					title: 'Twilight',
					type: 'image',
					url: theme5,
				},
				{
					title: 'Porple',
					type: 'image',
					url: theme6,
				},
				{
					title: 'White (Pro)',
					pro: true,
					type: 'image',
					url: theme7,
				},
				{
					title: 'Github (Pro)',
					pro: true,
					type: 'image',
					url: theme8,
				},
				{
					title: 'Gradient Light (Pro)',
					pro: true,
					type: 'image',
					url: theme9,
				},
				{
					title: 'Vs Code-Dark (Pro)',
					pro: true,
					type: 'image',
					url: theme10,
				},
				{
					title: 'Codepen Embed (Pro)',
					pro: true,
					type: 'image',
					url: theme11,
				},
				{
					title: 'Far (Pro)',
					pro: true,
					type: 'image',
					url: theme12,
				},
			],
		},
		{
			icon: codeTabsIcon,
			title: 'Multi-Tab Code Switcher (Pro)',
			children: [
				{
					title: 'Multi-Tab Code Switcher (Pro)',
					pro: true,
					type: 'iframe',
					url: 'https://bblockswp.com/demo/code-snippets-block-multi-tab-code-switcher/',
				},
			],
		},
		{
			icon: terminalIcon,
			title: 'Terminal / Command Line (Pro)',
			children: [
				{
					title: 'Terminal / Command Line (Pro)',
					pro: true,
					type: 'iframe',
					url: 'https://bblockswp.com/demo/code-snippets-block-terminal-command-line/',
				},
			],
		},
		{
			icon: remoteEmbedIcon,
			title: 'Remote Code Embed (Pro)',
			children: [
				{
					title: 'Remote Code Embed (Pro)',
					pro: true,
					type: 'iframe',
					url: 'https://bblockswp.com/demo/code-snippets-block-remote-code-embed/',
				},
			],
		},
		{
			icon: codeStepsIcon,
			title: 'Code Walkthrough / Steps (Pro)',
			children: [
				{
					title: 'Code Walkthrough / Steps (Pro)',
					pro: true,
					type: 'iframe',
					url: 'https://bblockswp.com/demo/code-snippets-block-code-walkthrough-steps/',
				},
			],
		},
		{
			icon: codeDiffIcon,
			title: 'Code Diff / Comparison (Pro)',
			children: [
				{
					title: 'Code Diff / Comparison (Pro)',
					pro: true,
					type: 'iframe',
					url: 'https://bblockswp.com/demo/code-snippets-block-code-diff-comparison/',
				},
			],
		},
		{
			icon: playgroundIcon,
			title: 'Live Code Playground (Pro)',
			children: [
				{
					title: 'Live Code Playground (Pro)',
					pro: true,
					type: 'iframe',
					url: 'https://bblockswp.com/demo/code-snippets-block-live-code-playground/',
				},
			],
		},
		{
			icon: diagramIcon,
			title: 'Diagram as Code (Pro)',
			children: [
				{
					title: 'Diagram as Code (Pro)',
					pro: true,
					type: 'iframe',
					url: 'https://bblockswp.com/demo/code-snippets-block-diagram-as-code/',
				},
			],
		},
		{
			icon: snapshotIcon,
			title: 'Code Snapshot (Pro)',
			children: [
				{
					title: 'Code Snapshot (Pro)',
					pro: true,
					type: 'iframe',
					url: 'https://bblockswp.com/demo/code-snippets-block-code-snapshot/',
				},
			],
		},
		{
			icon: apiTryitIcon,
			title: 'API Try-It Console (Pro)',
			children: [
				{
					title: 'API Try-It Console (Pro)',
					pro: true,
					type: 'iframe',
					url: 'https://bblockswp.com/demo/code-snippets-block-api-try-it-console/',
				},
			],
		},
		{
			icon: annotationsIcon,
			title: 'Annotated Code (Pro)',
			children: [
				{
					title: 'Annotated Code (Pro)',
					pro: true,
					type: 'iframe',
					url: 'https://bblockswp.com/demo/code-snippets-block-annotated-code/',
				},
			],
		},
		{
			icon: explainIcon,
			title: 'AI Code Explainer (Pro)',
			children: [
				{
					title: 'AI Code Explainer (Pro)',
					pro: true,
					type: 'iframe',
					url: 'https://bblockswp.com/demo/code-snippets-block-ai-code-explainer/',
				},
			],
		},
		{
			icon: pythonIcon,
			title: 'Run Python (Pro)',
			children: [
				{
					title: 'Run Python (Pro)',
					pro: true,
					type: 'iframe',
					url: 'https://bblockswp.com/demo/code-snippets-block-run-python/',
				},
			],
		},
		{
			icon: screencastIcon,
			title: 'Code Screencast (Pro)',
			children: [
				{
					title: 'Code Screencast (Pro)',
					pro: true,
					type: 'iframe',
					url: 'https://bblockswp.com/demo/code-snippets-block-code-screencast/',
				},
			],
		},
		{
			icon: jsonViewerIcon,
			title: 'JSON Explorer (Pro)',
			children: [
				{
					title: 'JSON Explorer (Pro)',
					pro: true,
					type: 'iframe',
					url: 'https://bblockswp.com/demo/code-snippets-block-json-explorer/',
				},
			],
		},
		{
			icon: regexIcon,
			title: 'Regex Tester (Pro)',
			children: [
				{
					title: 'Regex Tester (Pro)',
					pro: true,
					type: 'iframe',
					url: 'https://bblockswp.com/demo/code-snippets-block-regex-tester/',
				},
			],
		},
		{
			icon: spotlightIcon,
			title: 'Spotlight Code (Pro)',
			children: [
				{
					title: 'Spotlight Code (Pro)',
					pro: true,
					type: 'iframe',
					url: 'https://bblockswp.com/demo/code-snippets-block-spotlight-code/',
				},
			],
		},
	],
};

export const pricingInfo = {
	pluginId: 24583,
	planId: 40827,
	licenses: [ 1, 3, null ],
	button: {
		label: __( 'Buy Now ➜', 'code-snippets-block' ),
	},
	featured: {
		selected: 3,
	},
	// Every plan is a one-time payment, so the texts say nothing about renewals or prorating.
	hero: {
		description: __(
			'Same features on every plan, one-time payment. Just choose how many sites you need.',
			'code-snippets-block'
		),
	},
	faqs: [
		{
			q: __(
				'Will I receive updates if I purchase a lifetime license?',
				'code-snippets-block'
			),
			a: __(
				'Yes, a lifetime license includes lifetime updates and never expires.',
				'code-snippets-block'
			),
		},
		{
			q: __( 'Do you offer refunds?', 'code-snippets-block' ),
			a: __(
				'Yes. Every plan has a 14-day money-back guarantee.',
				'code-snippets-block'
			),
		},
	],
};

/**
 * Plans, prices and features of the separate Pro plugin for the Pricing and
 * Feature Comparison pages: a copy of api.bplugins.com/wp-json/bpl/v1/products/24583
 * (10 Dec 2026) with only what those pages read, so the dashboard requests
 * nothing from api.bplugins.com. Refresh it when the plans or prices change;
 * the checkout always shows the real price.
 *
 * The API listed the shortcode and the output section as Pro, but this free
 * plugin has both ([csb_code] and the block's Output option), so they are
 * listed under Free here.
 */
const freeFeatures = [
	{ title: 'One-Click Code Copy' },
	{ title: 'Custom Code Color Themes' },
	{ title: 'Clean Code Presentation' },
	{ title: 'Multi-Language Syntax Highlight' },
	{ title: 'Fully Responsive Layout' },
	{ title: 'Shortcode to use Code Block Anywhere' },
	{ title: 'Formatted Output Section' },
];

export const productInfo = {
	id: '24583',
	plans: [
		{
			id: '40826',
			name: 'free',
			title: 'Free',
			description: null,
			features: freeFeatures,
		},
		{
			id: '40827',
			name: 'pro',
			title: 'Pro',
			description: null,
			pricing: [
				{ licenses: 1, lifetime: 29 },
				{ licenses: 3, lifetime: 79 },
				{ licenses: null, lifetime: 199 },
			],
			features: [
				...freeFeatures,
				{ title: 'Custom Copy Button Position' },
				{ title: 'Premium Header Layouts (3 &amp; 4)' },
				{ title: '6 Exclusive Premium Themes' },
				{ title: 'Header Padding &amp; Background' },
				{ title: 'Custom Code Block Background' },
			],
		},
	],
};

/**
 * Our Plugins shows only the bPlugins plugins that are open on WordPress.org,
 * so every "View & Install" link leads to a plugin WordPress can install.
 */
export const ourPluginSlugs = [
	'3d-viewer',
	'html5-video-player',
	'pdf-poster',
	'document-emberdder',
	'advance-custom-html',
	'b-carousel-block',
	'embed-lottie-player',
];

/**
 * Props for the Settings page (bpl-tools Admin/Settings). Its Danger Zone
 * toggle saves "Delete plugin data on uninstall" through the
 * csbch_save_uninstall_option AJAX action (nonce + manage_options, see
 * includes/rootPlugin/Settings.php); uninstall.php deletes this list only
 * while it is on and Code Snippets Block Pro is not installed.
 *
 * @param {Object} props Dashboard props.
 * @return {Object} Settings props.
 */
export const settingsInfo = ( { settings = {} } ) => ( {
	deleteDataOnUninstall: !! settings.deleteData,
	uninstallNonce: settings.uninstallNonce || '',
	ajaxAction: settings.uninstallAction || '',
	cleanupItems: [
		__(
			'All code snippets (the Code Snippets post type) and their revisions',
			'code-snippets-block'
		),
		__(
			'Plugin settings: Google Fonts and data deletion',
			'code-snippets-block'
		),
		__(
			'Code Analytics data stored by versions up to 1.1.8',
			'code-snippets-block'
		),
	],
} );
