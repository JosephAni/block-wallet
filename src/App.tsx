import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { SdkConnectionProvider } from "./connector/sdk-connection-provider";
import { Navigation } from './components/Navigation';
import { Landing } from './pages/Landing';
import { Wallet } from './pages/Wallet';
import { Marketplace } from './pages/Marketplace';
import { Mining } from './pages/Mining';

function App() {
	return (
		<Router
			future={{
				v7_startTransition: true,
				v7_relativeSplatPath: true
			}}
		>
			<SdkConnectionProvider>
				<div className="app">
					<Navigation />
					<Routes>
						<Route path="/" element={<Landing />} />
						<Route path="/wallet" element={<Wallet />} />
						<Route path="/marketplace" element={<Marketplace />} />
						<Route path="/mining" element={<Mining />} />
					</Routes>
				</div>
			</SdkConnectionProvider>
		</Router>
	);
}

export default App;

