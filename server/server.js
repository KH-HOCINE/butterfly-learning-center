const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Route légère pour le moniteur (ne touche pas à la base de données)
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

// Rendre le dossier 'uploads' accessible publiquement
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Import des routes
const noticeRoutes = require('./routes/noticeRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const adminRoutes = require('./routes/adminRoutes');

// Connexion des routes au serveur
app.use('/api/notices', noticeRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/admin', adminRoutes);

if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET manquant dans le fichier .env');
  process.exit(1);
}

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('Connecté à MongoDB avec succès');
    await adminRoutes.ensureAdmin();
  })
  .catch((err) => console.error('Erreur de connexion MongoDB :', err));

app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});