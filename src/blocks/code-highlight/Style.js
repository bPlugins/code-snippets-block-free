import {
	mobileBreakpoint,
	tabBreakpoint,
} from '../../../../bpl-tools/utils/data';
import { getBoxValue } from '../../../../bpl-tools/utils/functions';
import {
	getBackgroundCSS,
	getBorderCSS,
	getBoxCSS,
	getColorsCSS,
	getMultiShadowCSS,
	getTypoCSS,
} from '../../../../bpl-tools/utils/getCSS';
import { cleanCSS, cssSafe, cssValue } from './utils/functions';

const Style = ( { attributes, id } ) => {
	const {
		codeTypo,
		lineNumbers,
		headerBg = {},
		height,
		width,
		wordWrap,
		padding,
		background,
		layout,
		border,
		clipBoardColors,
		headerTextColor,
		copyTypo = {},
		copyIconSize = {},
		headingTitleTypo,
		copyBtnPadding = {},
		headerPadding = {},
		shadow,
		copyBtnPosition = {},
		codeBg = {},
		outputTypo = {},
		outputPadding = {},
		outputBorder = {},
		outputColors,
	} = attributes;

	const mainSl = `#${ id }`;
	const directorySl = `${ mainSl } .bhcCodeHighlight`;
	const headerBgSl = `${ mainSl } .code-header`;
	const headerTitle = `${ headerBgSl } .bchHeaderText`;
	const codeBgSl = `${ mainSl } .hljs`;
	const copyBtn = `${ directorySl } .bchClickToCopy`;
	const copyIconBtn = `${ directorySl } .bchClickToCopy svg`;
	const outputTitleSl = `${ mainSl } .csb-output-title`;
	const outputSl = `${ mainSl } .output-content`;

	return (
		<style
			dangerouslySetInnerHTML={ {
				__html: cleanCSS( `

		${ getTypoCSS( '', headingTitleTypo ).googleFontLink } 
		${ getTypoCSS( '', copyTypo ).googleFontLink } 
		${ getTypoCSS( '', outputTypo ).googleFontLink } 


		${ getTypoCSS( headerTitle, headingTitleTypo ).styles }  
		${ getTypoCSS( copyBtn, copyTypo ).styles }  
		${ getTypoCSS( outputTitleSl, outputTypo ).styles }  

		${ headerBgSl }{
		  ${ getBackgroundCSS( headerBg ) }
		  
		}
		
		${ headerBgSl } .bchHeaderText{
		  color: ${ cssValue( headerTextColor?.color ) };
		}
		${ copyBtn }{
		   padding: ${ cssSafe( getBoxCSS( copyBtnPadding?.desktop ) ) };
		   top: ${ cssSafe( getBoxCSS( copyBtnPosition?.desktop.top ) ) };
		   left: ${ cssSafe( getBoxCSS( copyBtnPosition?.desktop.left ) ) };
		   bottom: ${ cssSafe( getBoxCSS( copyBtnPosition?.desktop.bottom ) ) };
		   right: ${ cssSafe( getBoxCSS( copyBtnPosition?.desktop.right ) ) };
		}
		${ headerBgSl }{
		   padding: ${ cssSafe( getBoxCSS( headerPadding?.desktop ) ) };
		   display: block;
		}
		${ codeBgSl }{
		 ${ getBackgroundCSS( codeBg ) }
		}
		${ outputSl }{
		  ${ getBorderCSS( outputBorder ) }
		  padding: ${ cssSafe( getBoxCSS( outputPadding?.desktop ) ) };
		  ${ getColorsCSS( outputColors ) };	  
		}
		${ tabBreakpoint }{ 
		    ${ copyBtn }{ 
			   padding: ${ cssSafe( getBoxCSS( copyBtnPadding?.tablet ) ) };
			   top: ${ cssSafe( getBoxCSS( copyBtnPosition?.tablet.top ) ) };
		       left: ${ cssSafe( getBoxCSS( copyBtnPosition?.tablet.left ) ) };
		       bottom: ${ cssSafe( getBoxCSS( copyBtnPosition?.tablet.bottom ) ) };
		       right: ${ cssSafe( getBoxCSS( copyBtnPosition?.tablet.right ) ) };
			} 
			${ headerBgSl }{
		      padding: ${ cssSafe( getBoxCSS( headerPadding?.tablet ) ) };
		   }
		   ${ outputSl }{
		      padding: ${ cssSafe( getBoxCSS( outputPadding?.tablet ) ) };	  
		    }
		}

		${ mobileBreakpoint }{ 
		    ${ copyBtn }{ 
			   padding: ${ cssSafe( getBoxCSS( copyBtnPadding?.mobile ) ) };
			   top: ${ cssSafe( getBoxCSS( copyBtnPosition?.mobile.top ) ) };
		       left: ${ cssSafe( getBoxCSS( copyBtnPosition?.mobile.left ) ) };
		       bottom: ${ cssSafe( getBoxCSS( copyBtnPosition?.mobile.bottom ) ) };
		       right: ${ cssSafe( getBoxCSS( copyBtnPosition?.mobile.right ) ) };
			}
			${ headerBgSl }{
		       padding: ${ cssSafe( getBoxCSS( headerPadding?.mobile ) ) };
		    } 
			${ outputSl }{
		      padding: ${ cssSafe( getBoxCSS( outputPadding?.mobile ) ) };	  
		    }
		}
		
		${ copyIconBtn }{
		   width: ${ cssValue( copyIconSize?.desktop ) }px;
		   height: ${ cssValue( copyIconSize?.desktop ) }px;
		}
		${ tabBreakpoint }{ 
		   ${ copyIconBtn }{
		     width: ${ cssValue( copyIconSize?.tablet ) }px;
		     height: ${ cssValue( copyIconSize?.tablet ) }px;
		   }
		}

		${ mobileBreakpoint }{ 
		   ${ copyIconBtn }{
		      width: ${ cssValue( copyIconSize?.mobile ) }px;
		      height: ${ cssValue( copyIconSize?.mobile ) }px;
		   }
		}
		${ directorySl } {
			padding: ${ cssSafe( getBoxValue( padding ) ) };
			${ getBackgroundCSS( background ) }
			width:${ cssValue( width?.desktop ) };
			height: ${ cssValue( height?.desktop === '0px' ? 'auto' : height?.desktop ) };
			box-shadow: ${ cssSafe( getMultiShadowCSS( shadow ) ) };
			${ getBorderCSS( border ) };
			${ ( () => {
				if ( layout?.align === 'left' ) {
					return `margin-right:auto;`;
				}
				if ( layout?.align === 'right' ) {
					return `margin-left:auto;`;
				}
				return `margin: 0 auto;`;
			} )() };
			overflow:hidden;
		}

		@media (max-width: 768px) {
			${ directorySl } {
				width:${ cssValue( width?.tablet || width?.desktop ) };
				height: ${ cssValue(
					( height?.tablet === '0px' ? 'auto' : height?.tablet ) ||
						( height?.desktop === '0px' ? 'auto' : height?.desktop )
				) };
			}
		}

		@media (max-width: 576px) {
			${ directorySl } {
				width:${ cssValue( width?.mobile || width?.tablet || width?.desktop ) };
				height: ${ cssValue(
					( height?.mobile === '0px' ? 'auto' : height?.mobile ) ||
						( height?.tablet === '0px'
							? 'auto'
							: height?.tablet ) ||
						( height?.desktop === '0px' ? 'auto' : height?.desktop )
				) };
			}
		}
		

		${ directorySl } .theme pre code {
  			white-space: ${ wordWrap && 'pre-wrap' };
		}

		${ directorySl } .theme, ${ directorySl } .theme span {
			font-size:${ cssValue( codeTypo?.desktop ) }px;
		}

		@media (max-width: 768px) {
			${ directorySl } .theme, ${ directorySl } .theme span {
				font-size:${ cssValue( codeTypo?.tablet || codeTypo?.desktop ) }px;
			}
		}

		@media (max-width: 576px) {
			${ directorySl } .theme, ${ directorySl } .theme span {
				font-size:${ cssValue(
					codeTypo?.mobile || codeTypo?.tablet || codeTypo?.desktop
				) }px;
			}
		}

		${ directorySl } .theme .hljs-ln-numbers {
			border-right: ${ lineNumbers ? '1px' : 'none' } solid #CCC;
			padding-right: ${ lineNumbers ? '5px' : '0px' };
		}

		${ directorySl } .theme .hljs-ln-n {
			display:${ lineNumbers ? 'block' : 'none' };
		}

		${ directorySl } .bchClickToCopy {
			${ getColorsCSS( clipBoardColors ) };
		   fill: ${ cssValue( clipBoardColors?.color ) } !important;
		}
		 
	` ),
			} }
		/>
	);
};
export default Style;
