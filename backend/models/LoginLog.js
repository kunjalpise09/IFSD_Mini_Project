import mongoose from 'mongoose';

const LoginLogSchema = new mongoose.Schema(
	{
		userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
		email: { type: String, required: true },
		ip: { type: String },
		userAgent: { type: String }
	},
	{ timestamps: true }
);

const LoginLog = mongoose.model('LoginLog', LoginLogSchema);
export default LoginLog;


