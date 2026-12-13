const jwt = require('jsonwebtoken');

// Middleware : vérifie le jeton JWT envoyé dans l'en-tête Authorization
module.exports = (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: 'Non autorisé' });
  }

  try {
    req.admin = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Session expirée, veuillez vous reconnecter' });
  }
};