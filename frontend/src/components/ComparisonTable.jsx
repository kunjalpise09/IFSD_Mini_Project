export default function ComparisonTable({ products, lowestPriceProductId }) {
	const formatINR = (value) =>
		new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);

	const rows = [
		{ key: 'price', label: 'Price', format: (v) => formatINR(v) },
		{ key: 'brand', label: 'Brand' },
		{ key: 'category', label: 'Category' },
		{ key: 'processor', label: 'Processor', from: 'specs' },
		{ key: 'ram', label: 'RAM', from: 'specs' },
		{ key: 'storage', label: 'Storage', from: 'specs' },
		{ key: 'display', label: 'Display', from: 'specs' },
		{ key: 'battery', label: 'Battery', from: 'specs' }
	];

	return (
		<div className="table-wrap">
			<table>
				<thead>
					<tr>
						<th>Spec</th>
						{products.map((p) => (
							<th key={p._id}>{p.name}</th>
						))}
					</tr>
				</thead>
				<tbody>
					{rows.map((row) => (
						<tr key={row.key}>
							<td className="muted">{row.label}</td>
							{products.map((p) => {
								const value =
									row.from === 'specs'
										? p.specs?.[row.key]
										: p[row.key];
								const display = row.format ? row.format(value) : value;
								const highlight =
									row.key === 'price' && String(p._id) === String(lowestPriceProductId);
								return (
									<td key={p._id} className={highlight ? 'highlight' : ''}>
										{display}
									</td>
								);
							})}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}


