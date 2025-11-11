import { useState } from 'react';
import api from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	const { setAuthFromToken } = useAuth();
	const navigate = useNavigate();

	async function handleSubmit(e) {
		e.preventDefault();
		setError('');
		try {
			const res = await api.post('/auth/signup', { name, email, password });
			localStorage.setItem('token', res.data.token);
			setAuthFromToken(res.data.token, res.data.user);
			navigate('/');
		} catch (err) {
			setError(err.response?.data?.error || 'Signup failed');
		}
	}

	return (
		<div className="card" style={{ maxWidth: 480, margin: '0 auto' }}>
			<h2>Create Account</h2>
			<form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
				<input className="input" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
				<input className="input" placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
				<input className="input" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
				{error && <div className="tag" style={{ borderColor: '#ef4444', color: '#fecaca' }}>{error}</div>}
				<button className="btn" type="submit">Sign up</button>
			</form>
		</div>
	);
}


