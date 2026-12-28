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
 * Whether a saved color can go into a swatch as it is.
 *
 * The value itself is shown, not its cleaned copy, so both have to be the same. A browser reads CSS
 * escapes ("u\72 l(…)" is "url(…)"), so a value with a backslash never passes.
 *
 * Existing users: every color the pickers save passes (hex, rgb(), hsl(), var(), color names, gradients),
 * so old blocks show the same swatches. A refused value only leaves the swatch at its default: the saved
 * post is not changed.
 *
 * @param {*} value Saved color.
 * @return {boolean} True for a color, a gradient or an empty text.
 */
const isColorText = ( value ) =>
	'string' === typeof value &&
	! value.includes( '\\' ) &&
	cssSafe( value ) === value.trim();

/**
 * The saved attributes without quotes and backslashes in the values that go into the stylesheet.
 *
 * No setting of the block needs them, but a single open quote in a font category, a color or an image
 * address makes the browser read the rest of the block's stylesheet as text, so its styles are lost.
 * In an image address ("url") they are encoded, everywhere else removed. Saved posts are not changed.
 *
 * @param {*}      value Attributes, or a value inside them.
 * @param {string} key   Its name.
 * @return {*} The same shape, with clean text.
 */
export const cleanStyleValues = ( value, key = '' ) => {
	if ( 'string' === typeof value ) {
		return 'url' === key
			? value.replace( /[\\"']/g, encodeQuote )
			: value.replace( /[\\"']/g, '' );
	}
	if ( Array.isArray( value ) ) {
		return value.map( ( item ) => cleanStyleValues( item ) );
	}
	if ( value && 'object' === typeof value ) {
		return Object.fromEntries(
			Object.entries( value ).map( ( [ name, item ] ) => [
				name,
				cleanStyleValues( item, name ),
			] )
		);
	}
	return value;
};

const encodeQuote = ( char ) =>
	( { '\\': '%5C', '"': '%22', "'": '%27' } )[ char ];

// Words (sans-serif, italic, line-through …) or a font weight.
const TYPO_VALUE = /^(?:[a-z][a-z -]*|[1-9]\d{0,3})$/i;

/**
 * Typography for getTypoCSS() of bpl-tools: the settings that are picked from a list keep only a value
 * such a list can hold. Anything else is left out, so the default applies.
 *
 * @param {Object} typo Saved typography.
 * @return {Object} Typography.
 */
export const cleanTypo = ( typo ) => {
	if ( ! typo || 'object' !== typeof typo ) {
		return {};
	}
	const clean = { ...typo };
	[
		'fontCategory',
		'fontWeight',
		'fontStyle',
		'textTransform',
		'textDecoration',
	].forEach( ( name ) => {
		if ( clean[ name ] && ! TYPO_VALUE.test( String( clean[ name ] ) ) ) {
			delete clean[ name ];
		}
	} );
	if ( clean.fontFamily && 'string' !== typeof clean.fontFamily ) {
		delete clean.fontFamily;
	}
	return clean;
};

/**
 * The colors of a ColorsControl (color, bg, gradient …) for the block sidebar.
 *
 * bpl-tools' ColorsControl puts the saved colors into the "background" of its two
 * swatches as they are, so a saved "url(…)" would be requested by the browser of
 * whoever opens the panel. Normal colors come back unchanged.
 *
 * @param {Object} colors Saved colors.
 * @return {Object} The same colors, without the ones that would load something. A color is always text:
 *                  anything else (a list with a "url(…)" in it, for example) is dropped too.
 */
export const safeColors = ( colors ) => {
	if ( ! colors || 'object' !== typeof colors ) {
		return colors;
	}
	return Object.fromEntries(
		Object.entries( colors ).map( ( [ key, value ] ) => [
			key,
			null === value || undefined === value || isColorText( value )
				? value
				: '',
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
