import { Outlet, Link, useLocation } from 'react-router-dom';

import { codeIcon } from '../utils/icons';

const navigation = [
	{ name: 'Welcome', href: '/welcome' },
	{ name: 'Blocks', href: '/blocks' },
	{ name: 'Demos', href: '/demos' },
];

const Layout = ( { name, version } ) => {
	const location = useLocation();

	return (
		<div className="bPlDashboard bPlDashboardV4">
			<div className="bPlDashboardHeader">
				<div className="pluginInfo">
					<span className="csbDashLogo" aria-hidden="true">
						{ codeIcon }
					</span>
					{ name && <h1>{ name }</h1> }
					{ version && (
						<div className="pluginVersion">v{ version }</div>
					) }
				</div>

				<nav className="bPlDashboardNav open">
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
			</div>

			<main className="bPlDashboardMain">
				<Outlet />
			</main>
		</div>
	);
};

export default Layout;
