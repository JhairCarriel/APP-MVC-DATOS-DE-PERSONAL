const express = require('express');
const path = require('path');
const rutas = require('./routes/personaRoutes');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.use(rutas);

app.listen(3000, () => {
  console.log('Servidor escuchando en http://localhost:3000');
});
