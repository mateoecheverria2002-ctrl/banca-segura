const express = require('express');
const controlador = require('../controladores/auth.controlador');

const router = express.Router();

router.post('/login', controlador.iniciarSesion);

module.exports = router;
