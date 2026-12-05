const reservationService = require('../services/reservationService');

exports.getAll = async (req, res) => {
  try { res.json(await reservationService.getAllByCatway(req.params.id)); }
  catch(e){ res.status(500).json({ error: e.message }); }
};

exports.getById = async (req, res) => {
  try { res.json(await reservationService.getById(req.params.id, req.params.idReservation)); }
  catch(e){ res.status(404).json({ error: e.message }); }
};

exports.create = async (req, res) => {
  try { res.status(201).json(await reservationService.create(req.params.id, req.body)); }
  catch(e){ res.status(400).json({ error: e.message }); }
};

exports.update = async (req, res) => {
  try { res.json(await reservationService.update(req.params.id, req.params.idReservation, req.body)); }
  catch(e){ res.status(400).json({ error: e.message }); }
};

exports.remove = async (req, res) => {
  try { await reservationService.remove(req.params.id, req.params.idReservation); res.json({ message: 'Réservation supprimée' }); }
  catch(e){ res.status(404).json({ error: e.message }); }
};