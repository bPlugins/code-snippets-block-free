/**
 * Babel config for `npm run build` / `npm start` (wp-scripts uses it instead of
 * its built-in one). The preset is the same one wp-scripts uses by default.
 *
 * bpl-tools is bundled from ../bpl-tools and calls __() without a text domain.
 * Its babel plugin adds this plugin's domain to those calls (files under
 * bpl-tools only), so their strings use this plugin's translations.
 * After changing this file, clear the cache: `npm run clean:cache`.
 */
module.exports = {
	presets: [ '@wordpress/babel-preset-default' ],
	plugins: [
		[
			'../bpl-tools/i18n/babel-plugin-text-domain',
			{ domain: 'code-snippets-block' },
		],
		// Lets the build drop bpl-tools icons this plugin does not use (see the file for why).
		'./tools/babel-plugin-pure-icons',
		// Leaves out unused parts of bpl-tools and marks this block's popovers (see the file for why).
		'./tools/babel-plugin-drop-unused-bpl',
	],
};
