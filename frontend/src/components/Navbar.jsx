import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
	const { user, logout } = useAuth();
	return (
		<nav className="navbar">
			<div className="navbar-inner">
				<Link to="/" className="brand">
					<span className="logo">🔍</span>
					<strong>CompareIt</strong>
				</Link>
				<div className="navlinks">
					<NavLink to="/" end>Home</NavLink>
					<NavLink to="/compare">Compare</NavLink>
					<NavLink to="/about">About</NavLink>
					<NavLink to="/contact">Contact</NavLink>
				</div>
				<div className="auth-actions">
					{user ? (
						<>
							<span className="tag">{user.name}</span>
							<button className="btn secondary" onClick={logout}>Logout</button>
						</>
					) : (
						<>
							<Link to="/login" className="btn secondary">Login</Link>
							<Link to="/signup" className="btn">Sign up</Link>
						</>
					)}
				</div>
			</div>
		</nav>
	);
}


