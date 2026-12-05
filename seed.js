require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Catway = require('./models/Catway');
const Reservation = require('./models/Reservation');

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  await User.deleteMany({}); await Catway.deleteMany({}); await Reservation.deleteMany({});
  const catways = JSON.parse(fs.readFileSync('catways.json', 'utf8'));
  const reservations = JSON.parse(fs.readFileSync('reservations.json', 'utf8'));
  await Catway.insertMany(catways);
  console.log('OK: ' + catways.length + ' catways importés');
  await Reservation.insertMany(reservations);
  console.log('OK: ' + reservations.length + ' réservations importées');
  const hash = await bcrypt.hash('123456', 10);
  await User.create({ username: 'admin', email: 'admin@russell.fr', password: hash, role: 'admin' });
  console.log('OK: compte admin@russell.fr / 123456 créé');
  process.exit();
}
run();