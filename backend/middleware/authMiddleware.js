import jwt from 'jsonwebtoken';

export function authRequired(req, res, next) {
	const header = req.headers.authorization || '';
	const token = header.startsWith('Bearer ') ? header.slice(7) : null;
	if (!token) return res.status(401).json({ error: 'Missing token' });
	try {
		const decoded = jwt.verify(token, process.env.JWT_SECRET || 'change_me');
		req.user = decoded;
		next();
	} catch (err) {
		return res.status(401).json({ error: 'Invalid token' });
	}
}

export function adminOnly(req, res, next) {
	if (!req.user || req.user.role !== 'admin') {
		return res.status(403).json({ error: 'Admin only' });
	}
	next();
}


