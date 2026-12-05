require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.json());

mongoose.connect(process.env.MONGO_URI || process.env.MONGODB_URI || 'mongodb://localhost:27017/port-russell')
  .then(() => console.log('MongoDB connecte'))
  .catch(err => console.log('Erreur MongoDB :', err));

app.get('/', (req, res) => {
  res.send('API Port Russell - ca marche !');
});

app.use('/catways', require('./routes/catways'));
app.use('/catways/:id/reservations', require('./routes/reservations'));

app.use('/users', require('./routes/users'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Serveur lance sur http://localhost:${PORT}`));
