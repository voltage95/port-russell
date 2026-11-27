const express = require('express');
const router = express.Router({ mergeParams: true });
const Catway = require('../models/catway');
const Reservation = require('../models/reservation');

async function getCatway(req, res) {
  const catway = await Catway.findById(req.params.id);
  if (!catway) {
    res.status(404).json({ error: 'Catway non trouvé' });
    return null;
  }
  return catway;
}

router.get('/', async (req, res) => {
  try {
    const catway = await getCatway(req, res);
    if (!catway) return;
    const reservations = await Reservation.find({ catwayNumber: catway.catwayNumber });
    res.json(reservations);
  } catch (e) {
    res.status(400).json({ error: 'ID invalide' });
  }
});

router.post('/', async (req, res) => {
  try {
    const catway = await getCatway(req, res);
    if (!catway) return;
    const reservation = await Reservation.create({
      catwayNumber: catway.catwayNumber,
      clientName: req.body.clientName,
      boatName: req.body.boatName,
      startDate: req.body.startDate,
      endDate: req.body.endDate
    });
    res.status(201).json(reservation);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.get('/:idReservation', async (req, res) => {
  try {
    const catway = await getCatway(req, res);
    if (!catway) return;
    const reservation = await Reservation.findById(req.params.idReservation);
    if (!reservation) return res.status(404).json({ error: 'Réservation non trouvée' });
    res.json(reservation);
  } catch (e) {
    res.status(400).json({ error: 'ID invalide' });
  }
});

router.put('/:idReservation', async (req, res) => {
  try {
    const catway = await getCatway(req, res);
    if (!catway) return;
    const reservation = await Reservation.findByIdAndUpdate(req.params.idReservation, req.body, { new: true, runValidators: true });
    if (!reservation) return res.status(404).json({ error: 'Réservation non trouvée' });
    res.json(reservation);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.delete('/:idReservation', async (req, res) => {
  try {
    const catway = await getCatway(req, res);
    if (!catway) return;
    const reservation = await Reservation.findByIdAndDelete(req.params.idReservation);
    if (!reservation) return res.status(404).json({ error: 'Réservation non trouvée' });
    res.json({ message: 'Réservation supprimée' });
  } catch (e) {
    res.status(400).json({ error: 'ID invalide' });
  }
});

module.exports = router;