import { useState } from 'react';

/**
 * Settings page: one card, "Load Google Fonts".
 *
 * While it is off, the Code block requests nothing from Google: a font chosen
 * in Typography is still written as font-family, so the browser uses it only
 * if the font is installed, and otherwise the theme's font. The value is
 * saved through the csbch_save_google_fonts AJAX action (nonce + manage_options,
 * see includes/rootPlugin/Settings.php).
 */
const Settings = ( { settings = {} } ) => {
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

	const messages = {
		saving: 'Saving…',
		saved: 'Saved.',
		error: 'Could not save the setting. Please reload the page and try again.',
	};

	return (
		<div className="csbSettings">
			<h2 className="csbSettingsTitle">Settings</h2>

			<section className="csbSettingsCard bPlDashboardCard">
				<div className="csbSettingsText">
					<h3>Load Google Fonts</h3>

					<p>
						When this is on, a font chosen in the Typography
						settings of a Code block (header title, copy button and
						output title) is loaded from Google Fonts
						(fonts.googleapis.com and fonts.gstatic.com) in the
						block editor and on the pages that show the block. The
						browser of each visitor then sends their IP address and
						browser details to Google.
					</p>

					<p>
						When this is off, nothing is requested from Google. The
						chosen font name is still used, so text shows in that
						font only if it is installed on the visitor&apos;s
						device; otherwise the theme&apos;s font is used.
					</p>
				</div>

				<div className="csbSettingsToggleRow">
					<label
						className="csbSettingsToggle"
						htmlFor="csbGoogleFonts"
					>
						<input
							id="csbGoogleFonts"
							type="checkbox"
							checked={ enabled }
							onChange={ toggle }
							disabled={ 'saving' === status || ! ajaxAction }
							aria-label="Load Google Fonts"
						/>
						<span
							className="csbSettingsSlider"
							aria-hidden="true"
						/>
					</label>

					<strong>{ enabled ? 'On' : 'Off' }</strong>

					{ status && (
						<span
							className={ `csbSettingsStatus ${ status }` }
							role="status"
						>
							{ messages[ status ] }
						</span>
					) }
				</div>
			</section>
		</div>
	);
};

export default Settings;
