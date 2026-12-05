const express = require('express');
const router = express.Router();
const Focaccia = require('../models/Focaccia');

// Voir toutes les focaccias avec leurs ingredients
router.get('/', async (req, res) => {
  const focaccias = await Focaccia.find().populate('ingredients.ingredient');
  res.json(focaccias);
});

// Voir une seule focaccia
router.get('/:id', async (req, res) => {
  const focaccia = await Focaccia.findById(req.params.id).populate('ingredients.ingredient');
  res.json(focaccia);
});

module.exports = router;