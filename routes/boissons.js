const express = require('express');
const router = express.Router();
const Boisson = require('../models/Boisson');

router.get('/', async (req, res) => {
  const boissons = await Boisson.find().populate('marque');
  res.json(boissons);
});

module.exports = router;