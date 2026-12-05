import blocks from './blocks';
import { gsIcons } from '../Components/GettingStartedTabs';
import images from '../../../assets/image/code-preview.svg';

const slug = 'code-snippets-block';

export const dashboardInfo = ( info ) => {
	const { version, adminUrl } = info;

	return {
		allBlocks: blocks,
		adminUrl,
		name: 'Code Snippets Block',
		displayName:
			'Code Snippets Block - Embed Code with One-Click Copy Feature',
		description:
			'The Code Snippets block makes it easy to copy code and restyle it with different themes — presenting code in a clean, beautiful, readable way.',
		slug,
		version,
		tagline:
			'Show beautifully highlighted, copy-ready code across your posts and pages — no configuration required.',
		layoutsLabel: 'Themes',
		layouts: [
			'Default',
			'Dark',
			'Tomorrow',
			'SolarizedLight',
			'Twilight',
			'Porple',
		],
		gettingStartedTabs: [
			{
				key: 'shortcode',
				label: 'ShortCode',
				icon: gsIcons.shortcode,
				steps: [
					{
						num: 1,
						title: 'Create a Code Snippet',
						body: 'Go to <code>Code Snippets &rarr; Add New</code>, build your snippet with the Code block, and publish.',
						link: {
							url: 'post-new.php?post_type=bch_block',
							label: 'Add New Snippet',
						},
					},
					{
						num: 2,
						title: 'Copy the Shortcode',
						body: 'From the Code Snippets list, copy the <code>[csb_code id="…"]</code> shortcode for your snippet.',
						link: {
							url: 'edit.php?post_type=bch_block',
							label: 'View All Snippets',
						},
					},
					{
						num: 3,
						title: 'Paste It Anywhere',
						body: 'Drop the shortcode into any post, page, widget area, or theme template to render your highlighted code.',
					},
				],
			},
			{
				key: 'gutenberg',
				label: 'Gutenberg',
				icon: gsIcons.gutenberg,
				steps: [
					{
						num: 1,
						title: 'Open the Block Editor',
						body: 'Edit any post or page where you want your code snippet to appear.',
					},
					{
						num: 2,
						title: 'Insert the Block',
						body: 'Click <strong>+</strong> (Add block), search for <code>Code</code>, and insert it.',
					},
					{
						num: 3,
						title: 'Configure Inline',
						body: 'Paste your code, pick a theme, and tune options from the sidebar — every change previews live.',
					},
				],
			},
			{
				key: 'elementor',
				label: 'Elementor',
				icon: gsIcons.elementor,
				steps: [
					{
						num: 1,
						title: 'Create a Code Snippet first',
						body: 'Build the snippet as a ShortCode entry — it carries the design across editors.',
						link: {
							url: 'post-new.php?post_type=bch_block',
							label: 'Add New Snippet',
						},
					},
					{
						num: 2,
						title: 'Open the Elementor Editor',
						body: 'Edit any page in Elementor where you want the code snippet.',
					},
					{
						num: 3,
						title: 'Use the ShortCode Widget',
						body: 'Drop Elementor\'s ShortCode widget into a section and paste <code>[csb_code id="X"]</code> — your snippet renders instantly.',
					},
				],
			},
			{
				key: 'theme',
				label: 'Theme / PHP',
				icon: gsIcons.theme,
				steps: [
					{
						num: 1,
						title: 'Build the Snippet',
						body: 'Create the ShortCode entry as usual, then copy its ID.',
						link: {
							url: 'edit.php?post_type=bch_block',
							label: 'Manage Snippets',
						},
					},
					{
						num: 2,
						title: 'Drop into a Template File',
						body: 'In any theme template, call <code>echo do_shortcode(\'[csb_code id="123"]\');</code> where you want the code.',
					},
					{
						num: 3,
						title: 'Style if Needed',
						body: 'Wrap the call in your own container to control width, spacing, or background per template.',
					},
				],
			},
		],
		media: {
			thumbnail: images,
		},
		pages: {
			org: `https://wordpress.org/plugins/${ slug }/`,
			landing: `https://bplugins.com/products/${ slug }/`,
			docs: `https://bplugins.com/docs/${ slug }/`,
		},
		changelogs: [
			{
				version: '1.1.9 – 5 December, 2026',
				type: 'update',
				list: [
					'Update: The plugin now contains only its free features; Pro-only themes, settings and blocks were removed. Existing blocks keep working and fall back to a free theme.',
					'Update: Demo & Help dashboard shows the blocks and demos only; demos open on bblockswp.com.',
					'Removed: Code Analytics and the sale banner.',
					'Fixed: Plugin header declares Requires PHP 7.4.',
				],
			},
			{
				version: '1.1.8 – 2 December, 2026',
				type: 'new',
				list: [
					'New: Black Friday deal page in the Code Snippets menu.',
					'Update: Black Friday banner and plugins page link now open the deal page and run until December 7, 2026.',
				],
			},
			{
				version: '1.1.7 – 17 November, 2026',
				type: 'new',
				list: [ 'Added: Discount Promo Banner in Dashboard.' ],
			},
			{
				version: '1.1.6 – 14 November, 2026',
				type: 'new',
				list: [
					'New (Pro): Code Analytics dashboard – views, copies and copy rate for every code block and snippet, copies by language, devices, engagement by block and problem snippets.',
					'New (Pro): CSV export and optional GA4 / Google Tag Manager code_copy events.',
					'New: "Copies (30 days)" and "Used in" columns in the Code Snippets list.',
					'New: Duplicate action for code snippets – a draft copy with all settings in one click.',
					'Privacy: only daily totals are stored – no cookies, no IP addresses, Do Not Track respected.',
					'Improved: all analytics database queries are fully prepared (Plugin Check compliant).',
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
					'Run Python (WASM) block and JSON Explorer block responsive issues fixed',
				],
			},
			{
				version: '1.1.0 – 23 June, 2026',
				type: 'update',
				list: [
					'Added new 16 blocks - Run Python (WASM), Code Screencast (Self-Typing), JSON Explorer, Regex Tester, Spotlight Code, Code Snapshot, API Try-It Console, Annotated Code, AI Code Explainer, Diagram as Code, Live Code Playground, Code Diff / Comparison, Multi-Tab Code Switcher, Terminal / Command Line, Remote Code Embed.',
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
			label: 'Start Now',
			url: `wp-admin/post-new.php?post_type=bch_block`,
		},
	};
};
