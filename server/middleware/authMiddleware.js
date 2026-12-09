const jwt = require('jsonwebtoken');

function verifyToken(req, res, next) {
    const token = req.cookies?.Authtoken;
    if (!token) {
        return res.status(401).json({ error: 'Access denied' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userType = decoded.userType; 
        req.userEmail = decoded.email; 
        next();
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            res.clearCookie('Authtoken', { path: '/' });
            return res.status(401).json({
                error: 'Your session has expired. Please sign in again.',
                code: 'TOKEN_EXPIRED',
            });
        }

        console.error('Token verification error:', error.message);
        res.clearCookie('Authtoken', { path: '/' });
        res.status(401).json({
            error: 'Your session is invalid. Please sign in again.',
            code: 'INVALID_TOKEN',
        });
    }
}

module.exports = verifyToken;
