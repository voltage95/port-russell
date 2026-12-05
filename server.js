require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const path = require('path');

const app = express();
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(express.static('public'));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB OK'))
  .catch(e => console.log('MongoDB ERREUR', e));

app.use('/auth', require('./routes/auth'));
app.use('/catways', require('./routes/catways'));
app.use('/users', require('./routes/Users'));
app.use('/focaccias', require('./routes/focaccias'));
app.use('/boissons', require('./routes/boissons'));
app.use('/ingredients', require('./routes/ingredients'));
app.use('/marques', require('./routes/marques'));

app.get('/', (req, res) => res.render('index'));
app.get('/dashboard', (req, res) => res.render('dashboard'));
app.get('/docs', (req, res) => res.render('docs'));

app.use('/catways/:id/reservations', require('./routes/reservations'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Serveur sur http://localhost:' + PORT));