import { __ } from '@wordpress/i18n';
import './shortcode.scss';

window.copyBPlAdminShortcode = ( id ) => {
	const input = document.querySelector(
		'#bPlAdminShortcode-' + id + ' input'
	);
	const tooltip = document.querySelector(
		'#bPlAdminShortcode-' + id + ' .tooltip'
	);
	input.select();
	input.setSelectionRange( 0, 30 );
	document.execCommand( 'copy' );
	tooltip.innerHTML = __( 'Copied Successfully!', 'code-snippets-block' );
	setTimeout( () => {
		tooltip.innerHTML = __( 'Copy To Clipboard', 'code-snippets-block' );
	}, 1500 );
};
