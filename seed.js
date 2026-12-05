require('dotenv').config();
const mongoose = require('mongoose');
const Marque = require('./models/Marque');
const Boisson = require('./models/Boisson');
const Ingredient = require('./models/Ingredient');
const Focaccia = require('./models/Focaccia');

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connecté');

  await Promise.all([Marque.deleteMany(), Boisson.deleteMany(), Ingredient.deleteMany(), Focaccia.deleteMany()]);

  const marques = await Marque.insertMany([
    { nom_marque: 'Coca-cola' },
    { nom_marque: 'Cristalline' },
    { nom_marque: 'Monster' },
    { nom_marque: 'Pepsico' },
  ]);
  const marqueByName = Object.fromEntries(marques.map(m => [m.nom_marque, m._id]));

  const boissonsData = [
    ['Coca-cola zéro','Coca-cola'], ['Coca-cola original','Coca-cola'],
    ['Fanta citron','Coca-cola'], ['Fanta orange','Coca-cola'], ['Capri-sun','Coca-cola'],
    ['Pepsi','Pepsico'], ['Pepsi Max Zéro','Pepsico'],
    ['Lipton zéro citron','Pepsico'], ['Lipton Peach','Pepsico'],
    ['Monster energy ultra gold','Monster'], ['Monster energy ultra blue','Monster'],
    ['Eau de source','Cristalline'],
  ];
  await Boisson.insertMany(boissonsData.map(([nom_boisson, marque]) => ({ nom_boisson, marque: marqueByName[marque] })));

  const ingredientsData = [
    ['Ail',2], ['Ananas',40], ['Artichaut',20], ['Bacon',80],
    ['Base Tomate',200], ['Base crème',200], ['Champignon',40],
    ['Chevre',50], ['Cresson',20], ['Emmental',50], ['Gorgonzola',50],
    ['Jambon cuit',80], ['Jambon fumé',80], ['Oeuf',50], ['Oignon',20],
    ['Olive noire',20], ['Olive verte',20], ['Parmesan',50], ['Piment',2],
    ['Poivre',1], ['Pomme de terre',80], ['Raclette',50], ['Salami',80],
    ['Tomate cerise',40], ['Mozarella',50],
  ];
  const ingredients = await Ingredient.insertMany(ingredientsData.map(([nom_ingredient, quantite_defaut_g]) => ({ nom_ingredient, quantite_defaut_g })));
  const ingByName = Object.fromEntries(ingredients.map(i => [i.nom_ingredient.toLowerCase(), i]));

  const focacciasData = [
    ['Mozaccia', 9.80, [['Base Tomate'],['Mozarella'],['Cresson'],['Jambon fumé'],['Ail'],['Artichaut'],['Champignon'],['Parmesan'],['Poivre'],['Olive noire']]],
    ['Gorgonzollaccia', 10.80, [['Base Tomate'],['Gorgonzola'],['Cresson'],['Ail'],['Champignon'],['Parmesan'],['Poivre'],['Olive noire']]],
    ['Raclaccia', 8.90, [['Base Tomate'],['Raclette'],['Cresson'],['Ail'],['Champignon'],['Parmesan'],['Poivre']]],
    ['Emmentalaccia', 9.80, [['Base crème'],['Emmental'],['Cresson'],['Champignon'],['Parmesan'],['Poivre'],['Oignon']]],
    ['Tradizione', 8.90, [['Base Tomate'],['Mozarella'],['Cresson'],['Jambon cuit'],['Champignon',80],['Parmesan'],['Poivre'],['Olive noire',10],['Olive verte',10]]],
    ['Hawaienne', 11.20, [['Base Tomate'],['Mozarella'],['Cresson'],['Bacon'],['Ananas'],['Piment'],['Parmesan'],['Poivre'],['Olive noire']]],
    ['Américaine', 10.80, [['Base Tomate'],['Mozarella'],['Cresson'],['Bacon'],['Pomme de terre',40],['Parmesan'],['Poivre'],['Olive noire']]],
    ['Paysanne', 12.80, [['Base crème'],['Chevre'],['Cresson'],['Pomme de terre'],['Jambon fumé'],['Ail'],['Artichaut'],['Champignon'],['Parmesan'],['Poivre'],['Olive noire'],['Oeuf']]],
  ];

  for (const [nom_focaccia, prix, ings] of focacciasData) {
    await Focaccia.create({
      nom_focaccia, prix,
      ingredients: ings.map(([nom, override]) => {
        const ing = ingByName[nom.toLowerCase()];
        return { ingredient: ing._id, quantite_g: override ?? ing.quantite_defaut_g };
      })
    });
  }

  console.log('Seed OK : 4 marques, 12 boissons, 25 ingredients, 8 focaccias');
  await mongoose.disconnect();
}
seed().catch(e => { console.error(e); process.exit(1); });