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
} from './icons';

/**
 * Blocks shown on the dashboard Blocks page and Welcome card.
 *
 * - `bch/code-highlight` is the block this plugin provides.
 * - Entries with `inPro: true` are blocks of the separate Pro plugin. They are NOT
 *   included in this plugin; the dashboard only names them and links to their live demo.
 */
export default [
	{
		name: 'bch/code-highlight',
		title: 'Code Snippets',
		icon: codeIcon,
		demo: `https://bblockswp.com/demo/code-snippets-block-all-demo/`,
	},
	{
		name: 'bch/code-tabs',
		title: 'Multi-Tab Code Switcher',
		icon: codeTabsIcon,
		demo: `https://bblockswp.com/demo/code-snippets-block-multi-tab-code-switcher/`,
		inPro: true,
	},
	{
		name: 'bch/terminal',
		title: 'Terminal / Command Line',
		icon: terminalIcon,
		demo: `https://bblockswp.com/demo/code-snippets-block-terminal-command-line/`,
		inPro: true,
	},
	{
		name: 'bch/remote-embed',
		title: 'Remote Code Embed',
		icon: remoteEmbedIcon,
		demo: `https://bblockswp.com/demo/code-snippets-block-remote-code-embed/`,
		inPro: true,
	},
	{
		name: 'bch/code-steps',
		title: 'Code Walkthrough / Steps',
		icon: codeStepsIcon,
		demo: `https://bblockswp.com/demo/code-snippets-block-code-walkthrough-steps/`,
		inPro: true,
	},
	{
		name: 'bch/code-diff',
		title: 'Code Diff / Comparison',
		icon: codeDiffIcon,
		demo: `https://bblockswp.com/demo/code-snippets-block-code-diff-comparison/`,
		inPro: true,
	},
	{
		name: 'bch/playground',
		title: 'Live Code Playground',
		icon: playgroundIcon,
		demo: `https://bblockswp.com/demo/code-snippets-block-live-code-playground/`,
		inPro: true,
	},
	{
		name: 'bch/diagram',
		title: 'Diagram as Code',
		icon: diagramIcon,
		demo: `https://bblockswp.com/demo/code-snippets-block-diagram-as-code/`,
		inPro: true,
	},
	{
		name: 'bch/snapshot',
		title: 'Code Snapshot',
		icon: snapshotIcon,
		demo: `https://bblockswp.com/demo/code-snippets-block-code-snapshot/`,
		inPro: true,
	},
	{
		name: 'bch/api-tryit',
		title: 'API Try-It Console',
		icon: apiTryitIcon,
		demo: `https://bblockswp.com/demo/code-snippets-block-api-try-it-console/`,
		inPro: true,
	},
	{
		name: 'bch/annotations',
		title: 'Annotated Code',
		icon: annotationsIcon,
		demo: `https://bblockswp.com/demo/code-snippets-block-annotated-code/`,
		inPro: true,
	},
	{
		name: 'bch/explain',
		title: 'AI Code Explainer',
		icon: explainIcon,
		demo: `https://bblockswp.com/demo/code-snippets-block-ai-code-explainer/`,
		inPro: true,
	},
	{
		name: 'bch/python',
		title: 'Run Python',
		icon: pythonIcon,
		demo: `https://bblockswp.com/demo/code-snippets-block-run-python/`,
		inPro: true,
	},
	{
		name: 'bch/screencast',
		title: 'Code Screencast',
		icon: screencastIcon,
		demo: `https://bblockswp.com/demo/code-snippets-block-code-screencast/`,
		inPro: true,
	},
	{
		name: 'bch/json-viewer',
		title: 'JSON Explorer',
		icon: jsonViewerIcon,
		demo: `https://bblockswp.com/demo/code-snippets-block-json-explorer/`,
		inPro: true,
	},
	{
		name: 'bch/regex',
		title: 'Regex Tester',
		icon: regexIcon,
		demo: `https://bblockswp.com/demo/code-snippets-block-regex-tester/`,
		inPro: true,
	},
	{
		name: 'bch/spotlight',
		title: 'Spotlight Code',
		icon: spotlightIcon,
		demo: `https://bblockswp.com/demo/code-snippets-block-spotlight-code/`,
		inPro: true,
	},
];
