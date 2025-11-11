import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Compare from './pages/Compare.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Signup from './pages/Signup.jsx';
import Login from './pages/Login.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

export default function App() {
	return (
		<div className="app-shell">
			<Navbar />
			<main className="container">
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/compare" element={<Compare />} />
					<Route path="/about" element={<About />} />
					<Route path="/contact" element={<Contact />} />
					<Route path="/signup" element={<Signup />} />
					<Route path="/login" element={<Login />} />
					<Route
						path="/admin"
						element={
							<ProtectedRoute>
								<div className="card">
									<h2>Admin Area</h2>
									<p>Only authenticated users can see this.</p>
								</div>
							</ProtectedRoute>
						}
					/>
				</Routes>
			</main>
		</div>
	);
}


