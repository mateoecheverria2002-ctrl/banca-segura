const express = require('express');
const controlador = require('../controladores/auth.controlador');
const limitarIntentos = require('../middlewares/limitarIntentos');

const router = express.Router();

router.post('/login', limitarIntentos, controlador.iniciarSesion);

module.exports = router;
