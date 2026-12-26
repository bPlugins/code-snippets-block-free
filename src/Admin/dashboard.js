import { createRoot } from 'react-dom/client';

import './dashboard.scss';
import App from './Components/App';
import { dashboardInfo } from './utils/data';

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
