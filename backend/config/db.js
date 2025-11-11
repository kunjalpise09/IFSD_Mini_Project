import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

export async function connectDB() {
	const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/product_compare';
	try {
		await mongoose.connect(uri, {
			dbName: uri.split('/').pop()
		});
		console.log('MongoDB connected');
	} catch (err) {
		console.error('MongoDB connection error:', err.message);
		process.exit(1);
	}
}


