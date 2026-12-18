
const Persona = require('../models/persona');

async function listar(req, res) {
  try {
    const personas = await Persona.listar();
    res.json(personas);
  } catch (error) {
    res.status(500).send(error.message);
  }
}

async function crear(req, res) {
  try {
    await Persona.crear(req.body);
    res.status(201).json({ mensaje: 'Persona registrada correctamente' });
  } catch (error) {
    res.status(500).send(error.message);
  }
}

module.exports = { listar, crear };
