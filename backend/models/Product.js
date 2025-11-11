import mongoose from 'mongoose';

const SpecSchema = new mongoose.Schema(
	{
		ram: { type: String, required: true },
		storage: { type: String, required: true },
		battery: { type: String, required: true },
		display: { type: String, required: true },
		processor: { type: String, required: true }
	},
	{ _id: false }
);

const ProductSchema = new mongoose.Schema(
	{
		name: { type: String, required: true },
		brand: { type: String, required: true },
		category: { type: String, required: true },
		price: { type: Number, required: true },
		imageUrl: { type: String, required: true },
		specs: { type: SpecSchema, required: true }
	},
	{ timestamps: true }
);

const Product = mongoose.model('Product', ProductSchema);
export default Product;


