const jwt = require('jsonwebtoken');
const fs = require('fs');
const publicKey = fs.readFileSync('./src/auth/jwtRS256.key.pub');

module.exports = (req, res, next) => {

    // Exclure les routes publiques et les fichiers statiques
    if(req.path === '/api/login' || 
       req.path === '/api/register' || 
       req.path === '/api/refresh-token' || 
       req.path === '/api-docs' || 
       req.path.startsWith('/api-docs/') ||
       req.path.startsWith('/client/') ||
       req.path.startsWith('/socket.io/') ||
       req.path === '/' ||
       req.path.endsWith('.html') ||
       req.path.endsWith('.css') ||
       req.path.endsWith('.js') ||
       req.path.endsWith('.ico')) {
        return next();
    }

    const authHeader = req.headers['authorization'];
    if (!authHeader) {
        return res.status(401).json({ message: "Token d'authentification manquant", data: null });
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: "Token d'authentification manquant", data: null });
    }

    jwt.verify(token, publicKey, { algorithms: ['RS256'] }, (err, user) => {
        if (err) {
            return res.status(403).json({ message: "Token d'authentification invalide", data: null });
        }
        req.user = user;
        next();
    });
};