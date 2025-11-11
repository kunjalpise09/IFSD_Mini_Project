import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
	const [user, setUser] = useState(null);
	const [selectedProducts, setSelectedProducts] = useState([]);

	useEffect(() => {
		const token = localStorage.getItem('token');
		if (token) {
			// We could decode, but we rely on persisted user when logging in
			// For simplicity, keep user in localStorage too
			const storedUser = localStorage.getItem('user');
			if (storedUser) {
				setUser(JSON.parse(storedUser));
			}
		}
	}, []);

	function setAuthFromToken(token, userPayload) {
		localStorage.setItem('token', token);
		localStorage.setItem('user', JSON.stringify(userPayload));
		setUser(userPayload);
	}

	function logout() {
		localStorage.removeItem('token');
		localStorage.removeItem('user');
		setUser(null);
	}

	function toggleSelected(product) {
		setSelectedProducts((prev) => {
			const exists = prev.some((p) => p._id === product._id);
			if (exists) return prev.filter((p) => p._id !== product._id);
			return [...prev, product];
		});
	}

	function clearSelected() {
		setSelectedProducts([]);
	}

	const value = useMemo(
		() => ({
			user,
			setAuthFromToken,
			logout,
			selectedProducts,
			toggleSelected,
			clearSelected
		}),
		[user, selectedProducts]
	);

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
	return useContext(AuthContext);
}


