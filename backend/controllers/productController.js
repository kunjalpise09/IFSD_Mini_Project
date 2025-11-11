import Product from '../models/Product.js';
import { compareProducts } from '../utils/compareHelper.js';

export async function getProducts(req, res, next) {
	try {
		const { search, category } = req.query;
		const query = {};
		if (category) query.category = category;
		if (search) {
			query.$or = [
				{ name: new RegExp(search, 'i') },
				{ brand: new RegExp(search, 'i') },
				{ category: new RegExp(search, 'i') }
			];
		}
		const products = await Product.find(query).sort({ createdAt: -1 });
		res.json(products);
	} catch (err) {
		next(err);
	}
}

export async function getProductById(req, res, next) {
	try {
		const product = await Product.findById(req.params.id);
		if (!product) return res.status(404).json({ error: 'Product not found' });
		res.json(product);
	} catch (err) {
		next(err);
	}
}

export async function createProduct(req, res, next) {
	try {
		const product = new Product(req.body);
		await product.save();
		res.status(201).json(product);
	} catch (err) {
		next(err);
	}
}

export async function deleteProduct(req, res, next) {
	try {
		const deleted = await Product.findByIdAndDelete(req.params.id);
		if (!deleted) return res.status(404).json({ error: 'Product not found' });
		res.json({ message: 'Deleted', id: req.params.id });
	} catch (err) {
		next(err);
	}
}

export async function compare(req, res, next) {
	try {
		const { ids } = req.body;
		if (!Array.isArray(ids) || ids.length === 0) {
			return res.status(400).json({ error: 'ids array is required' });
		}
		const products = await Product.find({ _id: { $in: ids } });
		const data = compareProducts(products);
		res.json(data);
	} catch (err) {
		next(err);
	}
}


