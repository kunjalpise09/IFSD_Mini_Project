import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import { connectDB } from './config/db.js';
import productRoutes from './routes/productRoutes.js';
import authRoutes from './routes/authRoutes.js';
import Product from './models/Product.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.get('/', (req, res) => {
	return res.json({ status: 'ok', message: 'Product Comparison API running' });
});
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);

// Global error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
	console.error('Error:', err);
	const status = err.status || 500;
	const message = err.message || 'Server error';
	res.status(status).json({ error: message });
});

const PORT = process.env.PORT || 5000;

async function seedIfEmpty() {
	const count = await Product.countDocuments();
	if (count > 0) return;
	const sample = [
		{
			name: 'Galaxy S24 Ultra',
			brand: 'Samsung',
			category: 'Phone',
			price: 1299,
			imageUrl: 'https://images.samsung.com/is/image/samsung/p6pim/levant/2401/gallery/levant-galaxy-s24-ultra-s928-sm-s928bztcmea-thumb-539055803',
			specs: {
				ram: '12GB',
				storage: '256GB',
				battery: '5000mAh',
				display: '6.8" QHD+ 120Hz',
				processor: 'Snapdragon 8 Gen 3'
			}
		},
		{
			name: 'iPhone 15 Pro Max',
			brand: 'Apple',
			category: 'Phone',
			price: 1199,
			imageUrl: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-model-unselect-gallery-2-202309?wid=512&hei=512',
			specs: {
				ram: '8GB',
				storage: '256GB',
				battery: '4422mAh',
				display: '6.7" 120Hz',
				processor: 'A17 Pro'
			}
		},
		{
			name: 'Pixel 8 Pro',
			brand: 'Google',
			category: 'Phone',
			price: 999,
			imageUrl: 'https://store.google.com/product/images/phone_pixel_8_pro.jpg',
			specs: {
				ram: '12GB',
				storage: '128GB',
				battery: '5050mAh',
				display: '6.7" QHD+ 120Hz',
				processor: 'Tensor G3'
			}
		},
		{
			name: 'OnePlus 12',
			brand: 'OnePlus',
			category: 'Phone',
			price: 799,
			imageUrl: 'https://image01.oneplus.net/ebp/202312/12/1-m.png',
			specs: {
				ram: '12GB',
				storage: '256GB',
				battery: '5400mAh',
				display: '6.82" 120Hz',
				processor: 'Snapdragon 8 Gen 3'
			}
		},
		{
			name: 'MacBook Air 15 (M3)',
			brand: 'Apple',
			category: 'Laptop',
			price: 1499,
			imageUrl: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba15-midnight-select-202402?wid=512&hei=512',
			specs: {
				ram: '16GB',
				storage: '512GB SSD',
				battery: 'Up to 18 hours',
				display: '15.3" Liquid Retina',
				processor: 'Apple M3'
			}
		},
		{
			name: 'Dell XPS 13',
			brand: 'Dell',
			category: 'Laptop',
			price: 1399,
			imageUrl: 'https://i.dell.com/sites/csimages/App-Merchandizing_Images/all/xps-13-9315-laptop.png',
			specs: {
				ram: '16GB',
				storage: '512GB SSD',
				battery: 'Up to 14 hours',
				display: '13.4" FHD+',
				processor: 'Intel Core Ultra 7'
			}
		},
		{
			name: 'HP Spectre x360',
			brand: 'HP',
			category: 'Laptop',
			price: 1299,
			imageUrl: 'https://ssl-product-images.www8-hp.com/digmedialib/prodimg/lowres/c08535864.png',
			specs: {
				ram: '16GB',
				storage: '1TB SSD',
				battery: 'Up to 16 hours',
				display: '14" OLED',
				processor: 'Intel Core Ultra 5'
			}
		},
		{
			name: 'Redmi Note 13 Pro',
			brand: 'Xiaomi',
			category: 'Phone',
			price: 349,
			imageUrl: 'https://i01.appmifile.com/webfile/globalimg/products/pc/redmi-note-13-pro-5g/specs01.png',
			specs: {
				ram: '8GB',
				storage: '256GB',
				battery: '5000mAh',
				display: '6.67" 120Hz',
				processor: 'Snapdragon 7s Gen 2'
			}
		},
		{
			name: 'Acer Swift Go 14',
			brand: 'Acer',
			category: 'Laptop',
			price: 899,
			imageUrl: 'https://static.acer.com/up/Resource/Acer/Laptops/Swift_Go_14/images/20231120/Swift_Go_14_AGW_ksp1.png',
			specs: {
				ram: '16GB',
				storage: '512GB SSD',
				battery: 'Up to 12 hours',
				display: '14" OLED 90Hz',
				processor: 'Intel Core Ultra 5'
			}
		}
	];
	await Product.insertMany(sample);
	console.log(`Seeded ${sample.length} products`);
}

async function start() {
	await connectDB();
	await seedIfEmpty();
	app.listen(PORT, () => {
		console.log(`Server listening on port ${PORT}`);
	});
}

start().catch((e) => {
	console.error(e);
	process.exit(1);
});


