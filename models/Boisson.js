const mongoose = require('mongoose');
module.exports = mongoose.model('Boisson', new mongoose.Schema({
  nom_boisson: { type: String, required: true },
  marque: { type: mongoose.Schema.Types.ObjectId, ref: 'Marque', required: true }
}));