import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../services/api.js';
import ComparisonTable from '../components/ComparisonTable.jsx';
import { Link } from 'react-router-dom';

export default function Compare() {
	const { selectedProducts, clearSelected } = useAuth();
	const [data, setData] = useState(null);
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		if (selectedProducts.length === 0) {
			setData(null);
			return;
		}
		setLoading(true);
		api.post('/products/compare', { ids: selectedProducts.map(p => p._id) })
			.then(res => setData(res.data))
			.finally(() => setLoading(false));
	}, [selectedProducts]);

	return (
		<div>
			<div className="hero">
				<h1>Compare Products</h1>
				<div style={{ display: 'flex', gap: 8 }}>
					<Link to="/" className="btn secondary">Add more</Link>
					<button className="btn danger" onClick={clearSelected}>Clear Comparison</button>
				</div>
			</div>
			{selectedProducts.length === 0 ? (
				<div className="card">
					<p>No products selected yet. Go to Home and add some.</p>
					<Link className="btn" to="/">Browse Products</Link>
				</div>
			) : loading ? (
				<div className="card skeleton" style={{ height: 200 }} />
			) : data ? (
				<ComparisonTable products={data.products} lowestPriceProductId={data.lowestPriceProductId} />
			) : null}
		</div>
	);
}


