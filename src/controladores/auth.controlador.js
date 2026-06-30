const pool = require('../config/basedatos');

/**
 * Valida el usuario y la contrasena contra la tabla usuarios.
 *
 * La consulta usa marcadores (?) y ya no arma la cadena SQL con los datos que
 * escribe el usuario. Asi el motor trata lo ingresado como un valor y no como
 * parte de la instruccion.
 */
async function iniciarSesion(req, res) {
  const usuario = (req.body.usuario || '').trim();
  const clave = req.body.clave || '';

  if (!usuario || !clave) {
    return res.status(400).json({ ok: false, mensaje: 'Complete usuario y contrasena.' });
  }

  const [filas] = await pool.query(
    'SELECT id, usuario, nombres, rol FROM usuarios WHERE usuario = ? AND clave = ?',
    [usuario, clave]
  );

  if (filas.length === 0) {
    return res.status(401).json({ ok: false, mensaje: 'El usuario o la contrasena no son correctos.' });
  }

  res.json({ ok: true, usuario: filas[0], siguiente: '/inicio' });
}

module.exports = { iniciarSesion };
