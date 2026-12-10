import { useState } from 'react';
import { __ } from '@wordpress/i18n';

/**
 * "Load Google Fonts" card on the dashboard's Settings page (shown inside
 * bpl-tools Admin/Settings, above the Danger Zone, with its classes).
 *
 * While it is off, the Code block requests nothing from Google: a font chosen
 * in Typography is still written as font-family, so the browser uses it only
 * if the font is installed, and otherwise the theme's font. The value is
 * saved through the csbch_save_google_fonts AJAX action (nonce +
 * manage_options, see includes/rootPlugin/Settings.php).
 *
 * @param {Object} props
 * @param {Object} props.settings { googleFonts, nonce, ajaxAction } from PHP.
 */
const GoogleFontsSetting = ( { settings = {} } ) => {
	const { googleFonts = false, nonce = '', ajaxAction = '' } = settings;

	const [ enabled, setEnabled ] = useState( !! googleFonts );
	const [ status, setStatus ] = useState( '' ); // '', 'saving', 'saved', 'error'

	const toggle = ( e ) => {
		const value = e.target.checked;
		const before = enabled;

		setEnabled( value );
		setStatus( 'saving' );

		const body = new window.FormData();
		body.append( 'action', ajaxAction );
		body.append( 'nonce', nonce );
		body.append( 'enabled', value ? '1' : '0' );

		window
			.fetch( window.ajaxurl, {
				method: 'POST',
				credentials: 'same-origin',
				body,
			} )
			.then( ( res ) => res.json() )
			.then( ( res ) => {
				if ( ! res?.success ) {
					throw new Error( 'not saved' );
				}
				setEnabled( !! res.data?.enabled );
				setStatus( 'saved' );
			} )
			.catch( () => {
				setEnabled( before );
				setStatus( 'error' );
			} );
	};

	let note = enabled
		? __(
				'Fonts chosen in the Code block load from Google.',
				'code-snippets-block'
		  )
		: __( 'Nothing is loaded from Google.', 'code-snippets-block' );

	if ( 'saved' === status ) {
		note = enabled
			? __(
					'Google Fonts are on. Fonts chosen in the Code block now load from Google.',
					'code-snippets-block'
			  )
			: __(
					'Google Fonts are off. Nothing is loaded from Google.',
					'code-snippets-block'
			  );
	} else if ( 'error' === status ) {
		note = __(
			'Could not save the setting. Please reload the page and try again.',
			'code-snippets-block'
		);
	}

	return (
		<section className="settingsCard">
			<header className="settingsCardHead">
				<div>
					<h2>
						{ __( 'Load Google Fonts', 'code-snippets-block' ) }
					</h2>
					<p>
						{ __(
							"Load the fonts chosen in a Code block's Typography settings (header title, copy button and output title) from Google Fonts (fonts.googleapis.com and fonts.gstatic.com). While this is on, the browser of everyone who views a page with such a block, in the editor and on your site, requests the font from Google, which receives their IP address and browser details. While it is off, nothing is requested from Google and a chosen font shows only if your theme or the visitor's device has it.",
							'code-snippets-block'
						) }
					</p>
				</div>
			</header>

			<footer className="settingsCardFoot">
				<div className="toggleRow">
					<label
						className="settingsToggle"
						htmlFor="csbchGoogleFonts"
					>
						<input
							id="csbchGoogleFonts"
							type="checkbox"
							checked={ enabled }
							onChange={ toggle }
							disabled={ 'saving' === status || ! ajaxAction }
							aria-label={ __(
								'Load Google Fonts',
								'code-snippets-block'
							) }
						/>
						<span className="toggleSlider" />
					</label>

					<div className="toggleLabel">
						<strong>
							{ enabled
								? __( 'On', 'code-snippets-block' )
								: __( 'Off', 'code-snippets-block' ) }
						</strong>
						<span role="status">{ note }</span>
					</div>
				</div>

				{ 'saving' === status && (
					<span className="settingsSaving">
						{ __( 'Saving…', 'code-snippets-block' ) }
					</span>
				) }
			</footer>
		</section>
	);
};

export default GoogleFontsSetting;
