module.exports = {
	root: true,
	extends: [ 'plugin:@wordpress/eslint-plugin/recommended' ],
	env: {
		browser: true,
		es2021: true,
	},
	globals: {
		// Injected via wp_add_inline_script in includes/rootPlugin/Enqueue.php.
		csbIsPipeChecker: 'readonly',
	},
	parserOptions: {
		requireConfigFile: false,
		babelOptions: {
			presets: [ require.resolve( '@wordpress/babel-preset-default' ) ],
		},
	},
	rules: {
		// The blocks intentionally rely on experimental @wordpress/components
		// controls (e.g. __experimentalUnitControl).
		'@wordpress/no-unsafe-wp-apis': 'off',
		// Allow the `x == null` idiom (matches null AND undefined); still
		// require === / !== everywhere else.
		eqeqeq: [ 'error', 'always', { null: 'ignore' } ],
		// Allow intentional error/warning logging; disallow stray console.log.
		'no-console': [ 'error', { allow: [ 'error', 'warn' ] } ],
		// This codebase documents with prose JSDoc, not typed @param tags.
		'jsdoc/require-param': 'off',
		'jsdoc/require-param-type': 'off',
		'jsdoc/require-returns-description': 'off',
		'jsdoc/check-param-names': 'off',
	},
};
