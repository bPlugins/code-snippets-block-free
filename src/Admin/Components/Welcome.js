import { __ } from '@wordpress/i18n';

import '../../../../bpl-tools/Admin/Welcome/style.scss';

import Overview from '../../../../bpl-tools/Admin/Welcome/Overview/Base';
import GettingStarted from '../../../../bpl-tools/Admin/Welcome/GettingStarted';
import Changelog from '../../../../bpl-tools/Admin/Welcome/Changelog';
import Info from '../../../../bpl-tools/Admin/Welcome/Info';
import { arrowRightIcon } from '../../../../bpl-tools/Admin/utils/icons';

/**
 * The dashboard's Welcome page: the shared bpl-tools parts, in the same layout
 * as bpl-tools/Admin/Welcome.
 *
 * Composed here instead of importing that page only for the "Upgrade to Pro"
 * link: bpl-tools puts a crown on it, this plugin uses a plain arrow.
 *
 * @param {Object} props `dashboardInfo` and `welcomeInfo` (utils/data.js).
 */
const Welcome = ( props ) => {
	const { gettingStarted, pages, changelogsLimit, changelogsReadMoreLabel } =
		props;

	return (
		<div className="bPlDashboardWelcome">
			<div className="heroRow">
				<Overview
					{ ...props }
					planBadge={
						<span className="planBadge isFree">
							{ __( 'Free Plan', 'code-snippets-block' ) }
						</span>
					}
					upgradeLink={
						<a className="ghostBtn" href="#/pricing">
							{ __( 'Upgrade to Pro', 'code-snippets-block' ) }
							{ arrowRightIcon }
						</a>
					}
				/>

				<GettingStarted { ...gettingStarted } pages={ pages } />
			</div>

			<div className="contentRow">
				<Changelog
					{ ...props }
					limit={ changelogsLimit }
					loadMoreLabel={ changelogsReadMoreLabel }
				/>

				<Info { ...props } />
			</div>
		</div>
	);
};
export default Welcome;
