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
import {
	cleanCSS,
	cleanStyleValues,
	cleanTypo,
	cssSafe,
} from './utils/functions';

// copyBtnPosition, copyBtnPadding, headerPadding, headerBg and codeBg have no control in this plugin, on
// purpose: their defaults and the themes (utils/functions.js) draw the block, and blocks saved with
// other values, by an older version for example, keep their look. Nothing here checks for Pro.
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
	} = cleanStyleValues( attributes );

	const headingTypo = cleanTypo( headingTitleTypo );
	const copyBtnTypo = cleanTypo( copyTypo );
	const outputTitleTypo = cleanTypo( outputTypo );

	const mainSl = `#${ id }`;
	const directorySl = `${ mainSl } .csbch-code`;
	const headerBgSl = `${ mainSl } .csbch-header`;
	const headerTitle = `${ headerBgSl } .csbch-header-text`;
	const codeBgSl = `${ mainSl } .hljs`;
	const copyBtn = `${ directorySl } .csbch-copy`;
	const copyIconBtn = `${ directorySl } .csbch-copy svg`;
	const outputTitleSl = `${ mainSl } .csbch-output-title`;
	const outputSl = `${ mainSl } .csbch-output-box`;

	return (
		<style
			dangerouslySetInnerHTML={ {
				__html: cleanCSS( `

		${ getTypoCSS( '', headingTypo ).googleFontLink } 
		${ getTypoCSS( '', copyBtnTypo ).googleFontLink } 
		${ getTypoCSS( '', outputTitleTypo ).googleFontLink } 


		${ getTypoCSS( headerTitle, headingTypo ).styles }  
		${ getTypoCSS( copyBtn, copyBtnTypo ).styles }  
		${ getTypoCSS( outputTitleSl, outputTitleTypo ).styles }  

		${ headerBgSl }{
		  ${ getBackgroundCSS( headerBg ) }
		  
		}
		
		${ headerBgSl } .csbch-header-text{
		  color: ${ cssSafe( headerTextColor?.color ) };
		}
		${ copyBtn }{
		   padding: ${ cssSafe( getBoxCSS( copyBtnPadding?.desktop ) ) };
		   top: ${ cssSafe( getBoxCSS( copyBtnPosition?.desktop?.top ) ) };
		   left: ${ cssSafe( getBoxCSS( copyBtnPosition?.desktop?.left ) ) };
		   bottom: ${ cssSafe( getBoxCSS( copyBtnPosition?.desktop?.bottom ) ) };
		   right: ${ cssSafe( getBoxCSS( copyBtnPosition?.desktop?.right ) ) };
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
			   top: ${ cssSafe( getBoxCSS( copyBtnPosition?.tablet?.top ) ) };
		       left: ${ cssSafe( getBoxCSS( copyBtnPosition?.tablet?.left ) ) };
		       bottom: ${ cssSafe( getBoxCSS( copyBtnPosition?.tablet?.bottom ) ) };
		       right: ${ cssSafe( getBoxCSS( copyBtnPosition?.tablet?.right ) ) };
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
			   top: ${ cssSafe( getBoxCSS( copyBtnPosition?.mobile?.top ) ) };
		       left: ${ cssSafe( getBoxCSS( copyBtnPosition?.mobile?.left ) ) };
		       bottom: ${ cssSafe( getBoxCSS( copyBtnPosition?.mobile?.bottom ) ) };
		       right: ${ cssSafe( getBoxCSS( copyBtnPosition?.mobile?.right ) ) };
			}
			${ headerBgSl }{
		       padding: ${ cssSafe( getBoxCSS( headerPadding?.mobile ) ) };
		    } 
			${ outputSl }{
		      padding: ${ cssSafe( getBoxCSS( outputPadding?.mobile ) ) };	  
		    }
		}
		
		${ copyIconBtn }{
		   width: ${ cssSafe( copyIconSize?.desktop ) }px;
		   height: ${ cssSafe( copyIconSize?.desktop ) }px;
		}
		${ tabBreakpoint }{ 
		   ${ copyIconBtn }{
		     width: ${ cssSafe( copyIconSize?.tablet ) }px;
		     height: ${ cssSafe( copyIconSize?.tablet ) }px;
		   }
		}

		${ mobileBreakpoint }{ 
		   ${ copyIconBtn }{
		      width: ${ cssSafe( copyIconSize?.mobile ) }px;
		      height: ${ cssSafe( copyIconSize?.mobile ) }px;
		   }
		}
		${ directorySl } {
			padding: ${ cssSafe( getBoxValue( padding || {} ) ) };
			${ getBackgroundCSS( background ) }
			width:${ cssSafe( width?.desktop ) };
			height: ${ cssSafe( height?.desktop === '0px' ? 'auto' : height?.desktop ) };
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
				width:${ cssSafe( width?.tablet || width?.desktop ) };
				height: ${ cssSafe(
					( height?.tablet === '0px' ? 'auto' : height?.tablet ) ||
						( height?.desktop === '0px' ? 'auto' : height?.desktop )
				) };
			}
		}

		@media (max-width: 576px) {
			${ directorySl } {
				width:${ cssSafe( width?.mobile || width?.tablet || width?.desktop ) };
				height: ${ cssSafe(
					( height?.mobile === '0px' ? 'auto' : height?.mobile ) ||
						( height?.tablet === '0px'
							? 'auto'
							: height?.tablet ) ||
						( height?.desktop === '0px' ? 'auto' : height?.desktop )
				) };
			}
		}
		

		${ directorySl } .csbch-theme pre code {
  			${ wordWrap ? 'white-space: pre-wrap;' : '' }
		}

		${ directorySl } .csbch-theme, ${ directorySl } .csbch-theme span {
			font-size:${ cssSafe( codeTypo?.desktop ) }px;
		}

		@media (max-width: 768px) {
			${ directorySl } .csbch-theme, ${ directorySl } .csbch-theme span {
				font-size:${ cssSafe( codeTypo?.tablet || codeTypo?.desktop ) }px;
			}
		}

		@media (max-width: 576px) {
			${ directorySl } .csbch-theme, ${ directorySl } .csbch-theme span {
				font-size:${ cssSafe(
					codeTypo?.mobile || codeTypo?.tablet || codeTypo?.desktop
				) }px;
			}
		}

		${ directorySl } .csbch-theme .hljs-ln-numbers {
			border-right: ${ lineNumbers ? '1px' : 'none' } solid #CCC;
			padding-right: ${ lineNumbers ? '5px' : '0px' };
		}

		${ directorySl } .csbch-theme .hljs-ln-n {
			display:${ lineNumbers ? 'block' : 'none' };
		}

		${ directorySl } .csbch-copy {
			${ getColorsCSS( clipBoardColors ) };
		   fill: ${ cssSafe( clipBoardColors?.color ) } !important;
		}
		 
	` ),
			} }
		/>
	);
};
export default Style;
