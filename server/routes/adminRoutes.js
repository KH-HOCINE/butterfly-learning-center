const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');
const Admin = require('../models/Admin');
const auth = require('../middleware/auth');

const router = express.Router();

// Limite les tentatives de connexion (anti force brute)
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { error: 'Trop de tentatives. Réessayez dans 15 minutes.' }
});

// Crée le compte admin au premier démarrage à partir de ADMIN_INITIAL_PASSWORD
// (le mot de passe est haché avant d'être enregistré en base)
const ensureAdmin = async () => {
  const count = await Admin.countDocuments();
  if (count > 0) return;

  const initial = process.env.ADMIN_INITIAL_PASSWORD;
  if (!initial) {
    console.warn('Aucun admin en base et ADMIN_INITIAL_PASSWORD absent : connexion impossible.');
    return;
  }
  const passwordHash = await bcrypt.hash(initial, 12);
  await Admin.create({ username: 'admin', passwordHash });
  console.log('Compte admin initial créé. Pensez à retirer ADMIN_INITIAL_PASSWORD du .env.');
};

// POST : Connexion
router.post('/login', loginLimiter, async (req, res) => {
  try {
    const { password } = req.body;
    const admin = await Admin.findOne({ username: 'admin' });

    if (!admin || !password || !(await bcrypt.compare(password, admin.passwordHash))) {
      return res.status(401).json({ error: 'Mot de passe incorrect.' });
    }

    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: '2h' });
    res.json({ token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT : Changer son mot de passe (connexion requise)
router.put('/password', auth, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!newPassword || newPassword.length < 8) {
      return res.status(400).json({ error: 'Le nouveau mot de passe doit contenir au moins 8 caractères.' });
    }

    const admin = await Admin.findById(req.admin.id);
    if (!admin || !(await bcrypt.compare(currentPassword || '', admin.passwordHash))) {
      return res.status(401).json({ error: 'Mot de passe actuel incorrect.' });
    }

    admin.passwordHash = await bcrypt.hash(newPassword, 12);
    admin.updatedAt = Date.now();
    await admin.save();

    res.json({ message: 'Mot de passe modifié avec succès.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
module.exports.ensureAdmin = ensureAdmin;