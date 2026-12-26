import { __ } from '@wordpress/i18n';
import './shortcode.scss';

// The ShortCode column of the snippet list (includes/rootPlugin/CustomColumn.php): a click copies it.
document.addEventListener( 'click', ( e ) => {
	const input = e.target.closest?.( '.csbchAdminShortcode input' );
	if ( ! input ) {
		return;
	}

	const tooltip = input.parentElement.querySelector( '.csbchTooltip' );

	input.select();
	document.execCommand( 'copy' );
	tooltip.textContent = __( 'Copied Successfully!', 'code-snippets-block' );
	setTimeout( () => {
		tooltip.textContent = __( 'Copy To Clipboard', 'code-snippets-block' );
	}, 1500 );
} );
