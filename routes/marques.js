const express = require('express');
const router = express.Router();
const Marque = require('../models/Marque');

router.get('/', async (req, res) => {
  const marques = await Marque.find();
  res.json(marques);
});

module.exports = router;