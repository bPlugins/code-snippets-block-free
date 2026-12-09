import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Style';
import MainArea from './MainArea';
import { RichText } from '@wordpress/block-editor';
import { setGoogleFonts } from '../../../../bpl-tools/utils/googleFonts';

// Same setting as in the editor (includes/rootPlugin/Settings.php).
setGoogleFonts( true === window.csbchGoogleFonts?.enabled );

document.addEventListener( 'DOMContentLoaded', () => {
	const codeHighLightEles = document.querySelectorAll(
		'.wp-block-bch-code-highlight'
	);
	codeHighLightEles?.forEach( ( codeHighlightEle ) => {
		let attributes = {};
		let codeContent = [];
		try {
			attributes =
				JSON.parse( codeHighlightEle?.dataset?.attributes ) || {};
			const codeHightLight =
				codeHighlightEle.querySelector( 'pre.bchCodeData' )?.innerText;
			codeContent = codeHightLight
				? JSON.parse(
						codeHightLight
							?.replace( /\n/g, ' ' )
							?.replace( /\s+/g, ' ' )
							?.trim()
				  )
				: [];
		} catch ( err ) {
			// Malformed/empty payload — render with safe defaults instead of throwing.
			console.error(
				'Code Snippets Block: failed to parse block data',
				err
			);
		}
		createRoot( codeHighlightEle ).render(
			<>
				<Style attributes={ attributes } id={ codeHighlightEle.id } />
				<div>
					<Directory
						attributes={ attributes }
						codeContent={ codeContent }
					/>
					{ attributes?.outputOption && (
						<div className="csb-output">
							<h4 className="csb-output-title">Output :</h4>
							<div className="output-content">
								<RichText.Content
									tagName="div"
									className="csb-output-content"
									value={ attributes.outputText }
								/>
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
