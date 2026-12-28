import { __ } from '@wordpress/i18n';
// Do not remove these three: all 6 themes of the block take some of their colors from them, so
// existing snippets would change color. The build limits them to this block
// (tools/postcss-scope-hljs.js), so they do not touch other code on the page.
import 'highlight.js/styles/github.css';
import 'highlight.js/styles/atom-one-dark.css';
import 'highlight.js/styles/monokai-sublime.css';

import HeaderOne from '../../../Components/Common/Header/HeaderOne';
import HeaderTwo from '../../../Components/Common/Header/HeaderTwo';

export const align = [
	{ value: 'left', label: __( 'Left', 'code-snippets-block' ) },
	{ value: 'right', label: __( 'Right', 'code-snippets-block' ) },
	{ value: 'center', label: __( 'Center', 'code-snippets-block' ) },
];

export const buttonList = [
	{ label: __( 'Icon', 'code-snippets-block' ), value: 'Icon' },
	{ label: __( 'Text', 'code-snippets-block' ), value: 'Text' },
];

export const themeOpt = [
	{ value: 'default', label: __( 'Solid', 'code-snippets-block' ) },
	{ value: 'dark', label: __( 'Dark', 'code-snippets-block' ) },
	{ value: 'tomorrow', label: __( 'Tomorrow', 'code-snippets-block' ) },
	{
		value: 'solarizedLight',
		label: __( 'Solarized Light', 'code-snippets-block' ),
	},
	{ value: 'twilight', label: __( 'Twilight', 'code-snippets-block' ) },
	{ value: 'porple', label: __( 'Porple', 'code-snippets-block' ) },
];
export const headerThemes = [
	{ value: 'one', label: __( 'One', 'code-snippets-block' ) },
	{ value: 'two', label: __( 'Two', 'code-snippets-block' ) },
];

/**
 * Theme and header values this plugin ships. Content saved with any other value
 * (for example by another edition of the block) falls back to the default look
 * instead of rendering unstyled, so existing posts never break.
 */
export const FREE_THEMES = themeOpt.map( ( t ) => t.value );
export const FREE_HEADERS = headerThemes.map( ( h ) => h.value );

export const safeTheme = ( theme ) =>
	FREE_THEMES.includes( theme ) ? theme : 'default';

export const safeHeader = ( header ) =>
	FREE_HEADERS.includes( header ) ? header : 'one';

export const HeaderThemeChange = ( { theme, attributes } ) => {
	if ( 'two' === safeHeader( theme ) ) {
		return <HeaderTwo attributes={ attributes } />;
	}
	return <HeaderOne />;
};

export const languageOpt = [
	// { value: 'markup', label: __('Markup', 'code-snippets-block') },
	{ value: 'html', label: __( 'HTML', 'code-snippets-block' ) },
	{ value: 'css', label: __( 'CSS', 'code-snippets-block' ) },
	{ value: 'scss', label: __( 'Scss', 'code-snippets-block' ) },
	{ value: 'less', label: __( 'less', 'code-snippets-block' ) },
	{ value: 'javascript', label: __( 'Javascript', 'code-snippets-block' ) },
	{ value: 'typeScript', label: __( 'TypeScript', 'code-snippets-block' ) },
	{ value: 'php', label: __( 'PHP', 'code-snippets-block' ) },
	{ value: 'ruby', label: __( 'Ruby', 'code-snippets-block' ) },
	{ value: 'Json', label: __( 'Json', 'code-snippets-block' ) },
	{ value: 'http', label: __( 'HTTP', 'code-snippets-block' ) },
	{ value: 'xml', label: __( 'XML', 'code-snippets-block' ) },
	{ value: 'rust', label: __( 'Rust', 'code-snippets-block' ) },
	{ value: 'dart', label: __( 'Dart', 'code-snippets-block' ) },
	{ value: 'java', label: __( 'Java', 'code-snippets-block' ) },
	{ value: 'sql', label: __( 'Sql', 'code-snippets-block' ) },
	{ value: 'go', label: __( 'Go', 'code-snippets-block' ) },
	{ value: 'kotlin', label: __( 'Kotlin', 'code-snippets-block' ) },
	{ value: 'julia', label: __( 'Julia', 'code-snippets-block' ) },
	{ value: 'python', label: __( 'Python', 'code-snippets-block' ) },
	{ value: 'swift', label: __( 'Swift', 'code-snippets-block' ) },
	{ value: 'scala', label: __( 'Scala', 'code-snippets-block' ) },
	{ value: 'haskell', label: __( 'Haskell', 'code-snippets-block' ) },
	{ value: 'perl', label: __( 'Perl', 'code-snippets-block' ) },
	{ value: 'c', label: __( 'C', 'code-snippets-block' ) },
	{ value: 'cpp', label: __( 'C++', 'code-snippets-block' ) },
];

export const generalStyleTabs = [
	{ name: 'general', title: __( 'General', 'code-snippets-block' ) },
	{ name: 'style', title: __( 'Style', 'code-snippets-block' ) },
];

export const toolTipPresets = [
	{
		label: __( 'Default', 'code-snippets-block' ),
		value: 'default',
		height: 'auto',
		width: '160px',
	},
	{
		label: __( 'Dark', 'code-snippets-block' ),
		value: 'dark',
		height: 'auto',
		width: '160px',
	},
	{
		label: __( 'Tomorrow', 'code-snippets-block' ),
		value: 'tomorrow',
		height: 'auto',
		width: '160px',
	},
	{
		label: __( 'Solarized-Light', 'code-snippets-block' ),
		value: 'solarizedLight',
		height: 'auto',
		width: '160px',
	},
	{
		label: __( 'Twilight', 'code-snippets-block' ),
		value: 'twilight',
		height: 'auto',
		width: '160px',
	},
	{
		label: __( 'Porple', 'code-snippets-block' ),
		value: 'porple',
		height: 'auto',
		width: '160px',
	},
];
