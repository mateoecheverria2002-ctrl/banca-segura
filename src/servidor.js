const path = require('path');
const express = require('express');
const session = require('express-session');
require('dotenv').config();

const rutasAuth = require('./rutas/auth.rutas');

const app = express();
const PUERTO = process.env.PUERTO || 3000;

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'publico')));

app.use(session({
  secret: process.env.SECRETO_SESION,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,      // el navegador no permite leer la cookie desde JavaScript
    sameSite: 'lax',
    maxAge: 1000 * 60 * 15
  }
}));

app.use('/auth', rutasAuth);

app.get('/inicio', (req, res) => {
  if (!req.session.usuario || !req.session.segundoFactorValidado) {
    return res.redirect('/login.html');
  }
  res.send(`<h2>Bienvenido ${req.session.usuario.nombres}</h2>
            <p>Rol: ${req.session.usuario.rol}</p>
            <a href="/auth/salir">Cerrar sesion</a>`);
});

app.listen(PUERTO, () => {
  console.log(`Servidor escuchando en http://localhost:${PUERTO}`);
});
