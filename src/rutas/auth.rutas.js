const express = require('express');
const controlador = require('../controladores/auth.controlador');
const limitarIntentos = require('../middlewares/limitarIntentos');

const router = express.Router();

router.post('/login', limitarIntentos, controlador.iniciarSesion);
router.post('/verificar-otp', controlador.verificarOtp);
router.post('/reenviar-otp', controlador.reenviarOtp);
router.get('/salir', controlador.cerrarSesion);

module.exports = router;
