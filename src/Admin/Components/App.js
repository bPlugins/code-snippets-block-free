import {
	HashRouter as Router,
	Routes,
	Route,
	Navigate,
} from 'react-router-dom';

import Demos from '../../../../bpl-tools/Admin/Demos';
import Pricing from '../../../../bpl-tools/Admin/Pricing';
import FeatureCompare from '../../../../bpl-tools/Admin/FeatureCompare';
import OurPlugins from '../../../../bpl-tools/Admin/OurPlugins';
import Blocks from '../../../../bpl-tools/Admin/Blocks';

import Layout from './Layout';
import Welcome from './Welcome';
import { demoInfo, pricingInfo } from '../utils/data';

/**
 * Demo & Help dashboard of the free plugin.
 *
 * This plugin has no license screen. The Blocks page only lists
 * the block included here and names the blocks of the separate Pro plugin.
 */
const App = ( props ) => (
	<Router>
		<Routes>
			<Route path="/" element={ <Layout { ...props } /> }>
				<Route index element={ <Welcome { ...props } /> } />

				<Route path="welcome" element={ <Welcome { ...props } /> } />

				<Route path="blocks" element={ <Blocks { ...props } /> } />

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
						/>
					}
				/>

				<Route
					path="feature-comparison"
					element={
						<FeatureCompare
							plans={ [ 'free', 'pro' ] }
							{ ...props }
						/>
					}
				/>

				<Route
					path="our-plugins"
					element={ <OurPlugins { ...props } /> }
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
