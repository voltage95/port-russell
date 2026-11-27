const express = require('express');
const router = express.Router();
const Catway = require('../models/catway');

// GET /catways - Liste tous les catways
router.get('/', async (req, res) => {
  try {
    const catways = await Catway.find();
    res.json(catways);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST /catways - Créer un catway
router.post('/', async (req, res) => {
  try {
    const catway = await Catway.create(req.body);
    res.status(201).json(catway);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// GET /catways/:id - Détail d'un catway
router.get('/:id', async (req, res) => {
  try {
    const catway = await Catway.findById(req.params.id);
    if (!catway) return res.status(404).json({ error: 'Catway non trouvé' });
    res.json(catway);
  } catch (e) {
    res.status(400).json({ error: 'ID invalide' });
  }
});

// PUT /catways/:id - Modifier QUE le catwayState
router.put('/:id', async (req, res) => {
  try {
    const catway = await Catway.findByIdAndUpdate(
      req.params.id,
      { catwayState: req.body.catwayState },
      { new: true, runValidators: true }
    );
    if (!catway) return res.status(404).json({ error: 'Catway non trouvé' });
    res.json(catway);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// DELETE /catways/:id
router.delete('/:id', async (req, res) => {
  try {
    const catway = await Catway.findByIdAndDelete(req.params.id);
    if (!catway) return res.status(404).json({ error: 'Catway non trouvé' });
    res.json({ message: 'Catway supprimé' });
  } catch (e) {
    res.status(400).json({ error: 'ID invalide' });
  }
});

module.exports = router;