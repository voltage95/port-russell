const mongoose = require('mongoose');
module.exports = mongoose.model('Marque', new mongoose.Schema({
  nom_marque: { type: String, required: true, unique: true }
}));