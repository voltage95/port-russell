const Catway = require('../models/Catway');

async function getAll() { 
  return Catway.find().sort({ catwayNumber: 1 }); 
}

async function getByNumber(number) {
  const catway = await Catway.findOne({ catwayNumber: number });
  if (!catway) throw new Error('Catway introuvable');
  return catway;
}

async function create(data) {
  if (!data.catwayNumber) throw new Error('catwayNumber est requis');
  if (!['long','short'].includes(data.catwayType)) throw new Error('Type invalide : long ou short');
  if (!['libre','occupe'].includes(data.catwayState)) throw new Error('Etat invalide : libre ou occupe');

  const exists = await Catway.findOne({ catwayNumber: data.catwayNumber });
  if (exists) throw new Error('Ce numéro de catway existe déjà');

  return Catway.create(data);
}

async function updateState(number, catwayState) {
  if (!['libre','occupe'].includes(catwayState)) throw new Error('Etat invalide : libre ou occupe');
  const updated = await Catway.findOneAndUpdate(
    { catwayNumber: number },
    { catwayState },
    { new: true, runValidators: true }
  );
  if (!updated) throw new Error('Catway introuvable');
  return updated;
}

async function remove(number) {
  const deleted = await Catway.findOneAndDelete({ catwayNumber: number });
  if (!deleted) throw new Error('Catway introuvable');
  return deleted;
}

module.exports = { getAll, getByNumber, create, updateState, remove };