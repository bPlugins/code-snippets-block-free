import { produce } from 'immer';

import { sanitizeCSSValue } from '../../../../../bpl-tools/utils/common';

export const themeChanges = ( theme, attributes ) => {
	return produce( attributes, ( draft ) => {
		draft.theme = theme;
		switch ( theme ) {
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
 * One CSS value for the <style> the block prints: a color or size from a block
 * attribute, or a value built by a bpl-tools helper that does not clean its parts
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
 * The colors of a ColorsControl (color, bg, gradient …) for the block sidebar.
 *
 * bpl-tools' ColorsControl puts the saved colors into the "background" of its two
 * swatches as they are, so a saved "url(…)" would be requested by the browser of
 * whoever opens the panel. Normal colors come back unchanged.
 *
 * @param {Object} colors Saved colors.
 * @return {Object} The same colors, without the ones that would load something.
 */
export const safeColors = ( colors ) => {
	if ( ! colors || 'object' !== typeof colors ) {
		return colors;
	}
	return Object.fromEntries(
		Object.entries( colors ).map( ( [ key, value ] ) => [
			key,
			'string' === typeof value && ! cssSafe( value ) ? '' : value,
		] )
	);
};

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
