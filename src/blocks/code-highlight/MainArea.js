import { useEffect, useRef, useState } from 'react';
import { __ } from '@wordpress/i18n';
import hljs from './utils/hljs';
import { cls } from './utils/classes';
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

	// The language becomes a class name, so only one that highlight.js knows is used (aliases such as
	// "js" too). Anything else was shown without colors before, and still is.
	const codeLanguage =
		'string' === typeof language && hljs.getLanguage( language )
			? language
			: 'plaintext';

	const codeString = `${ codeContent }`;

	const codeRef = useRef( null );
	const [ key, setKey ] = useState( 0 );
	const [ copied, setCopied ] = useState( false );

	const showHeader = headerPart === true;
	const copyLabel = copied
		? __( 'Copied', 'code-snippets-block' )
		: __( 'Copy', 'code-snippets-block' );

	useEffect( () => {
		if ( codeRef.current ) {
			hljs.highlightElement( codeRef.current );
			// Added by the line-number plugin, see utils/hljs.js. It stops with an error on empty code.
			if ( codeRef.current.textContent ) {
				hljs.lineNumbersBlock?.( codeRef.current );
			}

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

	function showCopied() {
		setCopied( true );
		setTimeout( () => setCopied( false ), 2000 );
	}

	// For HTTP pages, and when the browser refuses the clipboard (in an iframe, for example).
	function copyWithSelection( text ) {
		const textarea = document.createElement( 'textarea' );
		textarea.value = text;
		textarea.style.position = 'fixed';
		textarea.style.left = '-9999px';
		document.body.appendChild( textarea );
		textarea.select();
		const done = document.execCommand( 'copy' );
		document.body.removeChild( textarea );

		if ( done ) {
			showCopied();
		} else if ( codeRef.current ) {
			// Nothing was copied: select the code, so the reader can copy it with the keyboard.
			codeRef.current.ownerDocument.defaultView
				.getSelection()
				?.selectAllChildren( codeRef.current );
		}
	}

	function handleCopy() {
		// The code itself, not the text on the page: that has line numbers, and its spaces may differ.
		const text = codeString;

		if ( navigator.clipboard && window.isSecureContext ) {
			navigator.clipboard
				.writeText( text )
				.then( showCopied, () => copyWithSelection( text ) );
		} else {
			copyWithSelection( text );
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

			<div
				className={ `${ cls( 'csbch-theme', 'theme' ) } ${ cls(
					`csbch-theme-${ theme }`,
					theme
				) }` }
			>
				<pre>
					<code
						ref={ codeRef }
						key={ key }
						className={ `language-${ codeLanguage } hljs` }
					>
						{ codeString }
					</code>
				</pre>
				{ ( () => {
					if ( clipBoard !== true ) {
						return '';
					}
					if ( copyBtnOption === 'Text' ) {
						return (
							<button
								className={ `${ cls(
									'csbch-copy',
									'bchClickToCopy'
								) } ${
									copied
										? cls( 'csbch-copied', 'disable' )
										: ''
								}` }
								onClick={ handleCopy }
								disabled={ copied }
							>
								{ copyLabel }
							</button>
						);
					}
					return (
						<span
							className={ `${ cls(
								'csbch-copy',
								'bchClickToCopy'
							) } ${
								copied
									? `${ cls(
											'csbch-copied',
											'disable'
									  ) } ${ cls(
											'csbch-copied-icon',
											'bchIcon'
									  ) }`
									: ''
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
							title={ copyLabel }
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
