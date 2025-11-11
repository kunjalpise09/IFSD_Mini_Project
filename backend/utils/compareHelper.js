export function compareProducts(products) {
	if (!Array.isArray(products) || products.length === 0) return { products: [], lowestPriceProductId: null };
	let lowest = { price: Infinity, id: null };
	for (const p of products) {
		if (typeof p.price === 'number' && p.price < lowest.price) {
			lowest = { price: p.price, id: String(p._id) };
		}
	}
	return {
		products: products.map((p) => ({
			_id: p._id,
			name: p.name,
			brand: p.brand,
			category: p.category,
			price: p.price,
			imageUrl: p.imageUrl,
			specs: p.specs
		})),
		lowestPriceProductId: lowest.id
	};
}


