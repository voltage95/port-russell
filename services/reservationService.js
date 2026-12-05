const Reservation = require('../models/Reservation');
const Catway = require('../models/Catway');

async function getAllByCatway(catwayNumber) {
  return Reservation.find({ catwayNumber }).sort({ startDate: 1 });
}

async function getById(catwayNumber, id) {
  const r = await Reservation.findOne({ _id: id, catwayNumber });
  if (!r) throw new Error('Réservation introuvable');
  return r;
}

async function create(catwayNumber, data) {
  const catway = await Catway.findOne({ catwayNumber });
  if (!catway) throw new Error('Catway introuvable');
  if (new Date(data.startDate) >= new Date(data.endDate)) throw new Error('endDate doit être après startDate');

  const overlap = await Reservation.findOne({
    catwayNumber,
    startDate: { $lt: new Date(data.endDate) },
    endDate: { $gt: new Date(data.startDate) }
  });
  if (overlap) throw new Error('Ce catway est déjà réservé sur cette période');

  return Reservation.create({ ...data, catwayNumber });
}

async function update(catwayNumber, id, data) {
  const existing = await Reservation.findOne({ _id: id, catwayNumber });
  if (!existing) throw new Error('Réservation introuvable');

  const startDate = data.startDate ? new Date(data.startDate) : existing.startDate;
  const endDate = data.endDate ? new Date(data.endDate) : existing.endDate;
  if (startDate >= endDate) throw new Error('endDate doit être après startDate');

  const overlap = await Reservation.findOne({
    catwayNumber,
    _id: { $ne: id },
    startDate: { $lt: endDate },
    endDate: { $gt: startDate }
  });
  if (overlap) throw new Error('Ce catway est déjà réservé sur cette période');

  return Reservation.findOneAndUpdate({ _id: id, catwayNumber }, data, { new: true, runValidators: true });
}

async function remove(catwayNumber, id) {
  const deleted = await Reservation.findOneAndDelete({ _id: id, catwayNumber });
  if (!deleted) throw new Error('Réservation introuvable');
  return deleted;
}

module.exports = { getAllByCatway, getById, create, update, remove };