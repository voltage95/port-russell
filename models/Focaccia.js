const mongoose = require('mongoose');
module.exports = mongoose.model('Focaccia', new mongoose.Schema({
  nom_focaccia: { type: String, required: true },
  prix: { type: Number, required: true },
  ingredients: [{
    ingredient: { type: mongoose.Schema.Types.ObjectId, ref: 'Ingredient' },
    quantite_g: Number
  }]
}));
