const pool = require('../config/basedatos');

/**
 * Valida el usuario y la contrasena contra la tabla usuarios.
 */
async function iniciarSesion(req, res) {
  const usuario = req.body.usuario;
  const clave = req.body.clave;

  const consulta = "SELECT id, usuario, nombres, rol FROM usuarios " +
                   "WHERE usuario = '" + usuario + "' AND clave = '" + clave + "'";

  const [filas] = await pool.query(consulta);

  if (filas.length === 0) {
    return res.status(401).json({ ok: false, mensaje: 'El usuario o la contrasena no son correctos.' });
  }

  res.json({ ok: true, usuario: filas[0], siguiente: '/inicio' });
}

module.exports = { iniciarSesion };
