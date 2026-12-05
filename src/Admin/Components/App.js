import {
	HashRouter as Router,
	Routes,
	Route,
	Navigate,
} from 'react-router-dom';

import Layout from './Layout';
import Welcome from './Welcome';
import BlocksPage from './BlocksPage';
import DemosPage from './DemosPage';

const App = ( props ) => (
	<Router>
		<Routes>
			<Route path="/" element={ <Layout { ...props } /> }>
				<Route index element={ <Welcome { ...props } /> } />
				<Route path="welcome" element={ <Welcome { ...props } /> } />
				<Route path="blocks" element={ <BlocksPage { ...props } /> } />
				<Route path="demos" element={ <DemosPage { ...props } /> } />
				<Route
					path="*"
					element={ <Navigate to="/welcome" replace /> }
				/>
			</Route>
		</Routes>
	</Router>
);

export default App;
