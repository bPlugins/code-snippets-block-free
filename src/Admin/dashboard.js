import { createRoot } from 'react-dom/client';
import { __ } from '@wordpress/i18n';
import { addFilter } from '@wordpress/hooks';

import './dashboard.scss';
import App from './Components/App';
import { dashboardInfo } from './utils/data';

// The Pro card heading comes from bpl-tools ("Go %s Pro & Unlock Everything!"
// since bpl-tools 2.0.2, "Go %s Pro & Unlock More!" before). Swap only that one
// string, through the standard i18n filter, for plainer wording. Every other
// string, and bpl-tools itself, stay as they are.
const PRO_CARD_HEADINGS = [
	'Go %s Pro & Unlock Everything!',
	'Go %s Pro & Unlock More!',
];
addFilter(
	'i18n.gettext_code-snippets-block',
	'code-snippets-block/pro-card-heading',
	( translation, text ) => {
		if ( PRO_CARD_HEADINGS.includes( text ) ) {
			/* translators: %s: Plugin name. */
			return __( 'What %s Pro Adds', 'code-snippets-block' );
		}
		return translation;
	}
);

// Reads the JSON printed on the container, renders into it, then removes the attribute
document.addEventListener( 'DOMContentLoaded', () => {
	const el = document.getElementById( 'bchDashboard' );

	if ( ! el ) {
		return;
	}

	let info = {};
	try {
		const raw = el.dataset.info;
		if ( raw && raw !== 'undefined' && raw !== '' ) {
			info = JSON.parse( raw );
		}
	} catch ( e ) {
		// eslint-disable-next-line no-console
		console.warn( 'Code Snippets Block: Invalid data JSON', e );
	}

	createRoot( el ).render( <App { ...dashboardInfo( info ) } /> );

	el.removeAttribute( 'data-info' );
} );
