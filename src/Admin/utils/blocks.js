import { __ } from '@wordpress/i18n';
import { codeIcon } from './icons';

/**
 * The blocks this plugin ships, shown on the dashboard Blocks page.
 *
 * Only blocks of this plugin: `bch/code-highlight` is the required base block (always on).
 * The blocks of the separate Pro plugin are not listed here.
 *
 * `name` MUST match the registered block name (see each block's block.json).
 */
export default [
	{
		name: 'bch/code-highlight',
		title: __( 'Code Snippets', 'code-snippets-block' ),
		icon: codeIcon,
		demo: `https://bblockswp.com/demo/code-snippets-block-all-demo/`,
		status: 'published',
		required: true,
	},
];
