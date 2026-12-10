import { produce } from 'immer';

import { sanitizeCSSValue } from '../../../../../bpl-tools/utils/common';

export const themeChanges = ( theme, attributes ) => {
	return produce( attributes, ( draft ) => {
		draft.theme = theme;
		switch ( theme ) {
			case 'white':
				draft.lineNumbers = false;
				draft.headerBg = {
					color: '#E5EDFF',
				};
				draft.headerThemeOpt = 'three';
				draft.headerTextColor = {
					color: '#000000',
				};
				draft.border = {
					color: '#A3C9FF',
					style: 'solid',
					width: '1px',
					radius: '7px',
				};
				draft.codeBg = {
					color: '#F8F9FF',
				};
				draft.outputOption = true;
				break;
			case 'porple':
				draft.lineNumbers = true;
				draft.headerBg = {
					color: '#2f446e',
				};
				draft.headerThemeOpt = 'one';
				draft.headerTextColor = {
					color: '#ffff',
				};
				draft.border = {
					color: '#000',
					style: 'solid',
					width: '0px',
				};
				draft.codeBg = {
					color: '#292c36',
				};
				draft.outputOption = false;
				break;
			case 'twilight':
				draft.lineNumbers = true;
				draft.headerBg = {
					color: '#2f446e',
				};
				draft.headerTextColor = {
					color: '#ffff',
				};
				draft.headerThemeOpt = 'one';
				draft.border = {
					color: '#000',
					style: 'solid',
					width: '0px',
				};
				draft.codeBg = {
					color: '#1e1e1e',
				};
				draft.outputOption = false;
				break;
			case 'solarizedLight':
				draft.lineNumbers = true;
				draft.headerBg = {
					color: '#2f446e',
				};
				draft.headerThemeOpt = 'one';
				draft.headerTextColor = {
					color: '#ffff',
				};
				draft.border = {
					color: '#000',
					style: 'solid',
					width: '0px',
				};
				draft.codeBg = {
					color: '#fdf6e3',
				};
				draft.outputOption = false;
				break;
			case 'github':
				draft.lineNumbers = true;
				draft.headerBg = {
					color: '#2f446e',
				};
				draft.headerThemeOpt = 'one';
				draft.headerTextColor = {
					color: '#ffff',
				};
				draft.border = {
					color: '#000',
					style: 'solid',
					width: '0px',
				};
				draft.codeBg = {
					color: '#F3F3F3',
				};
				draft.outputOption = true;
				break;
			case 'vs-dark':
				draft.lineNumbers = true;
				draft.headerBg = {
					color: '#2f446e',
				};
				draft.headerThemeOpt = 'four';
				draft.headerTextColor = {
					color: '#ffff',
				};
				draft.border = {
					color: '#000',
					style: 'solid',
					width: '0px',
				};
				draft.codeBg = {
					color: '#202020',
				};
				draft.outputOption = true;
				break;
			case 'gradient-light':
				draft.lineNumbers = true;
				draft.headerBg = {
					color: '#2f446e',
				};
				draft.headerThemeOpt = 'three';
				draft.headerTextColor = {
					color: '#ffff',
				};
				draft.border = {
					color: '#000',
					style: 'solid',
					width: '0px',
				};
				draft.codeBg = {
					color: 'linear-gradient(295deg, #f9ccff 0%, #e6bbf9 11%, #9ec6f9 32%, #55e6ee 60%, #91f5d1 74%, #f9ffbf 98%)',
				};
				draft.outputOption = true;
				break;
			case 'tomorrow':
				draft.lineNumbers = true;
				draft.headerBg = {
					color: '#2f446e',
				};
				draft.headerThemeOpt = 'one';
				draft.headerTextColor = {
					color: '#ffff',
				};
				draft.border = {
					color: '#000',
					style: 'solid',
					width: '0px',
				};
				draft.codeBg = {
					color: '#fff',
				};
				draft.outputOption = false;
				break;
			case 'codepen-embed':
				draft.lineNumbers = true;
				draft.headerBg = {
					color: '#2f446e',
				};
				draft.headerThemeOpt = 'four';
				draft.headerTextColor = {
					color: '#ffff',
				};
				draft.border = {
					color: '#000',
					style: 'solid',
					width: '0px',
				};
				draft.codeBg = {
					color: '#222',
				};
				draft.outputOption = true;
				break;
			case 'far':
				draft.lineNumbers = true;
				draft.headerBg = {
					color: '#2f446e',
				};
				draft.headerThemeOpt = 'three';
				draft.headerTextColor = {
					color: '#ffff',
				};
				draft.border = {
					color: '#000',
					style: 'solid',
					width: '0px',
				};
				draft.codeBg = {
					color: '#000080',
				};
				draft.outputOption = true;
				break;
			case 'dark':
				draft.lineNumbers = true;
				draft.headerBg = {
					color: '#2f446e',
				};
				draft.headerThemeOpt = 'one';
				draft.headerTextColor = {
					color: '#ffff',
				};
				draft.border = {
					color: '#000',
					style: 'solid',
					width: '0px',
				};
				draft.codeBg = {
					color: '#303030',
				};
				draft.outputOption = false;
				break;
			default:
				draft.lineNumbers = true;
				draft.headerBg = {
					color: '#2f446e',
				};
				draft.headerThemeOpt = 'one';
				draft.border = {
					color: '#000',
					style: 'solid',
					width: '0px',
				};
				draft.headerTextColor = {
					color: '#ffff',
				};
				draft.outputOption = false;
				draft.codeBg = {
					color: '#F3F3F3',
				};
		}
	} );
};

/**
 * One CSS value from a block attribute (a color, a size), for the <style> the
 * block prints. Characters that could end the value or the rule, or start
 * markup, are removed, so a saved value can only ever be a value.
 * Normal values (#fff, rgba(0, 0, 0, .2), 18, 100%, 12px) are unchanged.
 *
 * @param {*} value Attribute value.
 * @return {string} Safe value; '' for null/undefined.
 */
export const cssValue = ( value ) =>
	null === value || undefined === value
		? ''
		: String( value ).replace( /[<>{};\\]|\/\*|\*\//g, '' );

/**
 * A whole CSS value built by a bpl-tools helper that does not clean its parts
 * (getBoxCSS, getBoxValue, getMultiShadowCSS): padding, position and
 * box-shadow. Runs the result through bpl-tools' sanitizeCSSValue(), which
 * removes characters that could end the value or the rule (; { } < > \ and
 * comments) and drops the value if it would load anything (url(), image(),
 * an import rule, …). Normal values (10px 20px, 0px 4px 12px 0px rgba(0, 0, 0, .2),
 * several shadows separated by commas) are unchanged.
 *
 * @param {*} value Value from the helper.
 * @return {string} Safe value; '' for null/undefined or a value that tried to load something.
 */
export const cssSafe = ( value ) =>
	null === value || undefined === value
		? ''
		: sanitizeCSSValue( String( value ) );

/**
 * Last check on the whole stylesheet: no markup, no script URLs, no old IE
 * expressions. Generated CSS never contains these.
 *
 * @param {string} css Stylesheet.
 * @return {string} The stylesheet without them.
 */
export const cleanCSS = ( css ) =>
	String( css || '' )
		.replace( /</g, '' )
		.replace( /javascript\s*:/gi, '' )
		.replace( /expression\s*\(/gi, '(' )
		.replace( /behavior\s*:/gi, '' );
