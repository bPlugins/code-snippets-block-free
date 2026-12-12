import { useEffect, useRef, useState } from 'react';
import hljs from 'highlight.js';
// Line numbers come from assets/js/highlightlinenumber.js, which block.json loads
// with the block (handle "csbch-highlight-line-numbers") and which adds lineNumbersBlock to
// the global hljs. A bundled copy of the same library ran before window.hljs
// existed and only logged "highlight.js not detected!", so it is not imported.
import { CopyDoneIcon, headerIcon } from './utils/icons';
import { HeaderThemeChange, safeHeader, safeTheme } from './utils/options';

const MainArea = ( { attributes, codeContent } ) => {
	const {
		language,
		code,
		copyBtnOption,
		lineNumbers,
		headerPart,
		clipBoard,
	} = attributes;

	// Values saved by another edition of the block fall back to the default look.
	const theme = safeTheme( attributes?.theme );
	const headerThemeOpt = safeHeader( attributes?.headerThemeOpt );

	const codeString = `${ codeContent }`;

	const codeRef = useRef( null );
	const [ key, setKey ] = useState( 0 );
	const [ copied, setCopied ] = useState( false );

	const showHeader = headerPart === true;

	useEffect( () => {
		if ( codeRef.current ) {
			hljs.highlightElement( codeRef.current );
			// `lineNumbersBlock` comes from the external highlightjs-line-numbers
			// script attached to the global hljs; guard so a load-order/iframe
			// hiccup can't crash the editor or the frontend render.
			window.hljs?.lineNumbersBlock?.( codeRef.current );

			// Toggle line number visibility
			const lineNumbersElements =
				codeRef.current.querySelectorAll( '.hljs-ln-n' );
			lineNumbersElements.forEach( ( element ) => {
				element.style.display = lineNumbers ? 'block' : 'none';
			} );
		}
	}, [ language, code, key, lineNumbers ] );

	// Update the key whenever code changes to force re-render and re-highlight
	useEffect( () => {
		setKey( ( prevKey ) => prevKey + 1 );
	}, [ code ] );

	function handleCopy() {
		if ( ! codeRef.current ) {
			return;
		}

		// Remove line numbers text
		const clonedNode = codeRef.current.cloneNode( true );
		clonedNode
			.querySelectorAll( '.hljs-ln-n' )
			.forEach( ( n ) => n.remove() );

		const text = clonedNode.innerText
			.replace( /\t/g, ' ' )
			.replace( / {2,}/g, ' ' )
			.trim();

		// Modern clipboard (HTTPS)
		if ( navigator.clipboard && window.isSecureContext ) {
			navigator.clipboard.writeText( text ).then( () => {
				setCopied( true );
				setTimeout( () => setCopied( false ), 2000 );
			} );
		}
		// Fallback for local / HTTP
		else {
			const textarea = document.createElement( 'textarea' );
			textarea.value = text;
			textarea.style.position = 'fixed';
			textarea.style.left = '-9999px';
			document.body.appendChild( textarea );
			textarea.select();
			document.execCommand( 'copy' );
			document.body.removeChild( textarea );

			setCopied( true );
			setTimeout( () => setCopied( false ), 2000 );
		}
	}

	return (
		<>
			{ showHeader && headerPart && (
				<HeaderThemeChange
					attributes={ attributes }
					theme={ headerThemeOpt }
				/>
			) }

			<div className={ `theme ${ theme }` }>
				<pre>
					<code
						ref={ codeRef }
						key={ key }
						className={ `language-${ language } hljs` }
					>
						{ codeString }
					</code>

					{ /* <RichText tagName="code" ref={codeRef} key={key} className={`language-${language} hljs`} value={code} onChange={(val) => console.log(val)} /> */ }
				</pre>
				{ ( () => {
					if ( clipBoard !== true ) {
						return '';
					}
					if ( copyBtnOption === 'Text' ) {
						return (
							<button
								className={ `bchClickToCopy ${
									copied ? 'disable' : ''
								}` }
								onClick={ handleCopy }
								disabled={ copied }
							>
								{ copied ? 'Copied' : 'Copy' }
							</button>
						);
					}
					return (
						<span
							className={ `bchClickToCopy  ${
								copied ? 'disable bchIcon' : ''
							}` }
							onClick={ handleCopy }
							onKeyDown={ ( e ) => {
								if ( e.key === 'Enter' || e.key === ' ' ) {
									e.preventDefault();
									handleCopy();
								}
							} }
							role="button"
							tabIndex={ 0 }
							title={ copied ? 'Copied' : 'Copy' }
							disabled={ copied }
						>
							{ copied ? CopyDoneIcon : headerIcon }
						</span>
					);
				} )() }
			</div>
		</>
	);
};

export default MainArea;
