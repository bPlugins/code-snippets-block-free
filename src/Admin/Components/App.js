import {
	HashRouter as Router,
	Routes,
	Route,
	Navigate,
} from 'react-router-dom';

import Demos from './Demos';
// These pages take the plan data from the plugin (productInfo), so the
// free plugin makes no request to api.bplugins.com. Our Plugins uses the list
// bundled in bpl-tools, so it makes no request to WordPress.org either.
import Pricing from '../../../../bpl-tools/Admin/Pricing/Base';
import FeatureCompare from '../../../../bpl-tools/Admin/FeatureCompare/Base';
import OurPlugins from '../../../../bpl-tools/Admin/OurPlugins';

import Layout from './Layout';
import Welcome from './Welcome';
import { BlocksPage } from './BlockList';
import Settings from '../../../../bpl-tools/Admin/Settings';
import GoogleFontsSetting from './GoogleFontsSetting';
import {
	demoInfo,
	featureCompareInfo,
	pricingInfo,
	productInfo,
	ourPluginSlugs,
	settingsInfo,
	welcomeInfo,
} from '../utils/data';

/**
 * Demo & Help dashboard of the free plugin.
 *
 * This plugin has no license screen. The Blocks page only lists the block
 * included here and names the blocks of the separate Pro plugin, with no
 * switches. Settings (bpl-tools Admin/Settings) holds the Google Fonts card
 * and the Danger Zone toggle that uninstall.php reads.
 */
const App = ( props ) => (
	<Router>
		<Routes>
			<Route path="/" element={ <Layout { ...props } /> }>
				<Route
					index
					element={
						<Welcome
							{ ...props }
							{ ...welcomeInfo( props.adminUrl ) }
						/>
					}
				/>

				<Route
					path="welcome"
					element={
						<Welcome
							{ ...props }
							{ ...welcomeInfo( props.adminUrl ) }
						/>
					}
				/>

				<Route path="blocks" element={ <BlocksPage { ...props } /> } />

				<Route
					path="settings"
					element={
						<Settings { ...props } { ...settingsInfo( props ) }>
							<GoogleFontsSetting { ...props } />
						</Settings>
					}
				/>

				<Route
					path="demos"
					element={ <Demos demoInfo={ demoInfo } { ...props } /> }
				/>

				<Route
					path="pricing"
					element={
						<Pricing
							pricingInfo={ pricingInfo }
							options={ {} }
							{ ...props }
							product={ productInfo }
						/>
					}
				/>

				<Route
					path="feature-comparison"
					element={
						<FeatureCompare
							plans={ [ 'free', 'pro' ] }
							{ ...props }
							{ ...featureCompareInfo }
							product={ productInfo }
						/>
					}
				/>

				<Route
					path="our-plugins"
					element={
						<OurPlugins { ...props } slugs={ ourPluginSlugs } />
					}
				/>

				<Route
					path="*"
					element={ <Navigate to="/welcome" replace /> }
				/>
			</Route>
		</Routes>
	</Router>
);

export default App;
