import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import LoginLog from '../models/LoginLog.js';

function signToken(user) {
	const payload = { sub: user._id, email: user.email, role: user.role };
	return jwt.sign(payload, process.env.JWT_SECRET || 'change_me', { expiresIn: '7d' });
}

export async function signup(req, res, next) {
	try {
		const { name, email, password } = req.body;
		if (!name || !email || !password) return res.status(400).json({ error: 'All fields are required' });
		const existing = await User.findOne({ email });
		if (existing) return res.status(409).json({ error: 'Email already registered' });
		const passwordHash = await bcrypt.hash(password, 10);
		const user = await User.create({ name, email, passwordHash });
		const token = signToken(user);
		res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
	} catch (err) {
		next(err);
	}
}

export async function login(req, res, next) {
	try {
		const { email, password } = req.body;
		if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
		const user = await User.findOne({ email });
		if (!user) return res.status(401).json({ error: 'Invalid credentials' });
		const ok = await bcrypt.compare(password, user.passwordHash);
		if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
		const token = signToken(user);
		// Log login attempt
		await LoginLog.create({
			userId: user._id,
			email: user.email,
			ip: req.ip,
			userAgent: req.headers['user-agent']
		});
		res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
	} catch (err) {
		next(err);
	}
}


