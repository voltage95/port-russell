const mongoose = require('mongoose');
module.exports = mongoose.model('Ingredient', new mongoose.Schema({
  nom_ingredient: { type: String, required: true, unique: true },
  quantite_defaut_g: { type: Number, required: true }
}));