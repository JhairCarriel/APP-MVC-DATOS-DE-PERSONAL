
const express = require('express');
const router = express.Router();
const controlador = require('../controllers/personaController');

router.get('/api/personal', controlador.listar);
router.post('/api/personal', controlador.crear);

module.exports = router;
