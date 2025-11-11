import { useEffect, useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';
import api from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { Link } from 'react-router-dom';

export default function Home() {
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [search, setSearch] = useState('');
	const [category, setCategory] = useState('');
	const { selectedProducts, toggleSelected } = useAuth();

	useEffect(() => {
		let mounted = true;
		setLoading(true);
		api.get('/products').then((res) => {
			if (mounted) {
				setProducts(res.data);
				setLoading(false);
			}
		}).catch(() => setLoading(false));
		return () => { mounted = false; };
	}, []);

	const categories = useMemo(() => {
		const set = new Set(products.map(p => p.category));
		return ['All', ...Array.from(set)];
	}, [products]);

	const filtered = useMemo(() => {
		return products.filter(p => {
			const matchesSearch = [p.name, p.brand, p.category].join(' ').toLowerCase().includes(search.toLowerCase());
			const matchesCategory = !category || category === 'All' ? true : p.category === category;
			return matchesSearch && matchesCategory;
		});
	}, [products, search, category]);

	return (
		<div>
			<div className="hero">
				<h1>Discover. Select. Compare.</h1>
				<Link to="/compare" className="btn">Go to Compare</Link>
			</div>
			<div className="searchbar">
				<input className="input" placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} />
				<select value={category} onChange={(e) => setCategory(e.target.value)}>
					{categories.map(c => <option key={c} value={c === 'All' ? '' : c}>{c}</option>)}
				</select>
				<span className="tag">Selected: {selectedProducts.length}</span>
			</div>
			{loading ? (
				<div className="grid">
					{Array.from({ length: 8 }).map((_, i) => (
						<div key={i} className="card skeleton" style={{ height: 260 }} />
					))}
				</div>
			) : (
				<div className="grid">
					{filtered.map(p => (
						<ProductCard
							key={p._id}
							product={p}
							selected={selectedProducts.some(sp => sp._id === p._id)}
							onCompareToggle={toggleSelected}
						/>
					))}
				</div>
			)}
		</div>
	);
}


