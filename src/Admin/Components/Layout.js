import { Outlet, Link, useLocation } from 'react-router-dom';
import { __ } from '@wordpress/i18n';

import Header from './Header';

const navigation = [
	{ name: __( 'Welcome', 'code-snippets-block' ), href: '/welcome' },
	{ name: __( 'Blocks', 'code-snippets-block' ), href: '/blocks' },
	{ name: __( 'Demos', 'code-snippets-block' ), href: '/demos' },
	{ name: __( 'Pricing', 'code-snippets-block' ), href: '/pricing' },
	{
		name: __( 'Feature Comparison', 'code-snippets-block' ),
		href: '/feature-comparison',
	},
	{ name: __( 'Settings', 'code-snippets-block' ), href: '/settings' },
];

const Layout = ( props ) => {
	const location = useLocation();

	return (
		<div className="bPlDashboard">
			<Header { ...props }>
				<nav className="bPlDashboardNav">
					{ navigation.map( ( item ) => (
						<Link
							key={ item.href }
							to={ item.href }
							className={ `navLink ${
								location.pathname === item.href ? 'active' : ''
							}` }
						>
							{ item.name }
						</Link>
					) ) }
				</nav>
			</Header>

			<main className="bPlDashboardMain">
				<Outlet />
			</main>
		</div>
	);
};
export default Layout;
