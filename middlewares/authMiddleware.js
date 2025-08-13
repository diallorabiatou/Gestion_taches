const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.protect = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader) return res.status(401).json({ erreur: 'Token manquant' });

  const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : authHeader;
  if (!token) return res.status(401).json({ erreur: 'Token mal formé' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // attacher l'utilisateur (sans password)
    const user = await User.findById(decoded.id).select('-password');
    if (!user) return res.status(401).json({ erreur: 'Utilisateur introuvable' });
    req.user = user;
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') return res.status(401).json({ erreur: 'Token expiré' });
    return res.status(401).json({ erreur: 'Token invalide' });
  }
};

exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ erreur: 'Non authentifié' });
    if (!roles.includes(req.user.role)) return res.status(403).json({ erreur: 'Accès refusé' });
    next();
  };
};