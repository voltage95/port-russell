const catwayService = require('../services/catwayService');

exports.getAll = async (req, res) => {
  try { res.json(await catwayService.getAll()); }
  catch(e){ res.status(500).json({ error: e.message }); }
};

exports.getByNumber = async (req, res) => {
  try { res.json(await catwayService.getByNumber(req.params.id)); }
  catch(e){ res.status(404).json({ error: e.message }); }
};

exports.create = async (req, res) => {
  try { res.status(201).json(await catwayService.create(req.body)); }
  catch(e){ res.status(400).json({ error: e.message }); }
};

exports.updateState = async (req, res) => {
  try { res.json(await catwayService.updateState(req.params.id, req.body.catwayState)); }
  catch(e){ res.status(404).json({ error: e.message }); }
};

exports.remove = async (req, res) => {
  try { await catwayService.remove(req.params.id); res.json({ message: 'Catway supprimé' }); }
  catch(e){ res.status(404).json({ error: e.message }); }
};