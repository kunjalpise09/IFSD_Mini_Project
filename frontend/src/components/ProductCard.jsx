export default function ProductCard({ product, onCompareToggle, selected }) {
	const formatINR = (value) =>
		new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);

	return (
		<div className="card product-card">
			<img src={product.imageUrl} alt={product.name} onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/400x300?text=Image'; }} />
			<div>
				<div className="product-meta">
					<div>
						<div><strong>{product.name}</strong></div>
						<div className="muted">{product.brand} • {product.category}</div>
					</div>
					<div className="price">{formatINR(product.price)}</div>
				</div>
				<div className="muted" style={{ marginTop: 8 }}>{product.specs.processor} • {product.specs.ram} • {product.specs.storage}</div>
			</div>
			<button className={`btn ${selected ? 'secondary' : ''}`} onClick={() => onCompareToggle(product)}>
				{selected ? 'Remove' : 'Add to Compare'}
			</button>
		</div>
	);
}


