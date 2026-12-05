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
	tooltip.innerHTML = wp.i18n.__(
		'Copied Successfully!',
		'advanced-post-block'
	);
	setTimeout( () => {
		tooltip.innerHTML = wp.i18n.__(
			'Copy To Clipboard',
			'advanced-post-block'
		);
	}, 1500 );
};
