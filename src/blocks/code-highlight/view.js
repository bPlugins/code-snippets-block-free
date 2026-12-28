import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Style';
import MainArea from './MainArea';
import { cls } from './utils/classes';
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
 * outputText is only there on pages cached before 1.1.10 (or in such a typed copy), so only simple
 * tags are kept, without inline styles: a styled <span> could cover the whole page.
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
	return sanitizeHTML( attributes?.outputText, { style: false } );
};

/**
 * The element render.php prints the code into. The second name is the one up to 1.1.10, for cached pages.
 *
 * @param {Element} el Block wrapper.
 * @return {Element|null} The element, or null when this is not a block that render.php printed.
 */
const getCodeData = ( el ) =>
	el.querySelector( 'pre.csbch-code-data, pre.bchCodeData' );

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
	const json = getCodeData( el )?.textContent?.trim();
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
 * The id the block's styles are written for. It goes on an element inside the wrapper.
 *
 * It is new on every page view and never read from the page: somebody can type a copy of the block
 * into a post with the id of another block or of a part of the theme, and its colors and sizes would
 * then apply there. The wrapper keeps the id that render.php printed, so links to it still work.
 *
 * @param {number} index Position of the block on the page.
 * @return {string} An id nobody can know beforehand.
 */
const getStyleId = ( index ) =>
	`csbch-code-${ index }-${ Math.random().toString( 36 ).slice( 2, 10 ) }`;

document.addEventListener( 'DOMContentLoaded', () => {
	const codeHighLightEles = document.querySelectorAll(
		'.wp-block-bch-code-highlight'
	);
	codeHighLightEles?.forEach( ( codeHighlightEle, index ) => {
		if ( ! getCodeData( codeHighlightEle ) ) {
			return;
		}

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

		const styleId = getStyleId( index );

		createRoot( codeHighlightEle ).render(
			<>
				<Style attributes={ attributes } id={ styleId } />
				<div id={ styleId }>
					<Directory
						attributes={ attributes }
						codeContent={ codeContent }
					/>
					{ attributes?.outputOption && (
						<div className={ cls( 'csbch-output', 'csb-output' ) }>
							<h4
								className={ cls(
									'csbch-output-title',
									'csb-output-title'
								) }
							>
								{ __( 'Output :', 'code-snippets-block' ) }
							</h4>
							<div
								className={ cls(
									'csbch-output-box',
									'output-content'
								) }
							>
								<div
									className={ cls(
										'csbch-output-content',
										'csb-output-content'
									) }
								>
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
		<div className={ cls( 'csbch-code', 'bhcCodeHighlight' ) }>
			<MainArea attributes={ attributes } codeContent={ codeContent } />
		</div>
	);
};
