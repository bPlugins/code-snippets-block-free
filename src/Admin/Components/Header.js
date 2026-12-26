import { __ } from '@wordpress/i18n';

import HeaderBase from '../../../../bpl-tools/Admin/Header/Base';
import Button from '../../../../bpl-tools/Components/Button/Button';
import { arrowRightIcon } from '../../../../bpl-tools/Admin/utils/icons';

/**
 * Dashboard header: the shared bpl-tools one with this plugin's two buttons.
 * "Upgrade Pro" has a plain arrow: nothing in this plugin is locked.
 *
 * @param {Object} props Dashboard props.
 */
const Header = ( props ) => (
	<HeaderBase
		{ ...props }
		buttons={
			<>
				{ props.displayOurPlugins && (
					<a className="linkButton" href="#/our-plugins">
						{ __( 'Our Plugins', 'code-snippets-block' ) }
					</a>
				) }

				<Button className="upgrade" href="#/pricing">
					{ arrowRightIcon }
					{ __( 'Upgrade Pro', 'code-snippets-block' ) }
				</Button>
			</>
		}
	/>
);
export default Header;
