import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Style';
import MainArea from './MainArea';
import { RawHTML } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { setGoogleFonts } from '../../../../bpl-tools/utils/googleFonts';
import { sanitizeHTML } from '../../../../bpl-tools/utils/common';

// Same setting as in the editor (includes/rootPlugin/Settings.php).
setGoogleFonts( true === window.csbchGoogleFonts?.enabled );

/**
 * The output text as safe HTML.
 *
 * render.php prints it as markup, so WordPress has filtered it (wp_kses_post), also when somebody
 * typed a copy of the block's markup into a post. data-attributes is not filtered that way: its
 * outputText is only there on pages cached before the update, and is cleaned before use.
 *
 * @param {Element} el         Block wrapper.
 * @param {Object}  attributes Parsed data-attributes.
 * @return {string} HTML.
 */
const getOutputHTML = ( el, attributes ) => {
	const data = el.querySelector( 'pre.csbchOutputData' );
	if ( data ) {
		return ( data.querySelector( 'template' ) || data ).innerHTML;
	}
	return sanitizeHTML( attributes?.outputText );
};

/**
 * The code, as it was typed: its indentation and spaces are part of it.
 *
 * render.php prints it as one line of JSON. Some page optimizers add line breaks to a page, which are
 * not allowed inside JSON text; only then are they turned into spaces.
 *
 * @param {Element} el Block wrapper.
 * @return {string|Array} Code, or an empty list without one.
 */
const getCode = ( el ) => {
	const json = el.querySelector( 'pre.bchCodeData' )?.textContent?.trim();
	if ( ! json ) {
		return [];
	}
	try {
		return JSON.parse( json );
	} catch ( err ) {
		return JSON.parse( json.replace( /\s+/g, ' ' ) );
	}
};

/**
 * The wrapper's id, which Style.js puts into its CSS selectors.
 *
 * render.php always prints "bhcCodeHighlight-<number>", but somebody can type a copy of the block
 * into a post with an id such as "x{}body{…}", which would add rules for the whole page. An id that
 * is not a plain name is replaced, so the block still shows and its styles stay its own.
 *
 * @param {Element} el    Block wrapper.
 * @param {number}  index Position of the block on the page.
 * @return {string} An id that is safe in a selector.
 */
const getSafeId = ( el, index ) => {
	if ( ! /^[a-z][\w-]*$/i.test( el.id ) ) {
		el.id = `csbch-code-${ index }`;
	}
	return el.id;
};

// Class names on the page (bhcCodeHighlight, theme, code-header, headerOne, bchClickToCopy, csb-output,
// output-content …) are generic, but kept on purpose: site owners may have custom CSS that targets
// them, and renaming would break it. Their styles are scoped to the block, so they affect nothing
// else. New class names use the csbch prefix.
document.addEventListener( 'DOMContentLoaded', () => {
	const codeHighLightEles = document.querySelectorAll(
		'.wp-block-bch-code-highlight'
	);
	codeHighLightEles?.forEach( ( codeHighlightEle, index ) => {
		let attributes = {};
		let codeContent = [];
		try {
			attributes =
				JSON.parse( codeHighlightEle?.dataset?.attributes ) || {};
			codeContent = getCode( codeHighlightEle );
		} catch ( err ) {
			// Malformed/empty payload — render with safe defaults instead of throwing.
			console.error(
				'Code Snippets Block: failed to parse block data',
				err
			);
		}
		// Read before React replaces the wrapper's content.
		const outputHTML = attributes?.outputOption
			? getOutputHTML( codeHighlightEle, attributes )
			: '';

		createRoot( codeHighlightEle ).render(
			<>
				<Style
					attributes={ attributes }
					id={ getSafeId( codeHighlightEle, index ) }
				/>
				<div>
					<Directory
						attributes={ attributes }
						codeContent={ codeContent }
					/>
					{ attributes?.outputOption && (
						<div className="csb-output">
							<h4 className="csb-output-title">
								{ __( 'Output :', 'code-snippets-block' ) }
							</h4>
							<div className="output-content">
								<div className="csb-output-content">
									<RawHTML>{ outputHTML }</RawHTML>
								</div>
							</div>
						</div>
					) }
				</div>
			</>
		);

		codeHighlightEle?.removeAttribute( 'data-attributes' );
	} );
} );

const Directory = ( { attributes, codeContent } ) => {
	if ( ! codeContent ) {
		return <p></p>;
	}

	return (
		<div className="bhcCodeHighlight">
			<MainArea attributes={ attributes } codeContent={ codeContent } />
		</div>
	);
};
