const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;
    await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connecté à MongoDB');
  } catch (err) {
    console.error('Erreur connexion MongoDB', err);
    process.exit(1);
  }
};

module.exports = connectDB;