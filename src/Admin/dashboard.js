import { createRoot } from 'react-dom/client';
import { __ } from '@wordpress/i18n';
import { addFilter } from '@wordpress/hooks';

import './dashboard.scss';
import App from './Components/App';
import { dashboardInfo } from './utils/data';

// Some headings come from bpl-tools and speak of "unlocking", which reads as if
// this free plugin had locked features. It has none: Pro is a separate plugin.
// Swap only these strings, through the standard i18n filter, for plainer
// wording. Every other string, and bpl-tools itself, stay as they are.
const PRO_CARD_HEADINGS = [
	'Go %s Pro & Unlock Everything!', // bpl-tools 2.0.2 and later.
	'Go %s Pro & Unlock More!', // Before bpl-tools 2.0.2.
];
const COMPARE_TEXTS = {
	'Ready to unlock everything?': () =>
		__( 'Want the Pro features too?', 'code-snippets-block' ),
	'See exactly what unlocks when you upgrade.': () =>
		__(
			'Compare what this free plugin and the separate Pro plugin include.',
			'code-snippets-block'
		),
};
addFilter(
	'i18n.gettext_code-snippets-block',
	'code-snippets-block/pro-card-heading',
	( translation, text ) => {
		if ( PRO_CARD_HEADINGS.includes( text ) ) {
			/* translators: %s: Plugin name. */
			return __( 'What %s Pro Adds', 'code-snippets-block' );
		}
		if ( COMPARE_TEXTS[ text ] ) {
			return COMPARE_TEXTS[ text ]();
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
