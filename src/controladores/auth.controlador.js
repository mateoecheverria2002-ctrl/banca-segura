const bcrypt = require('bcrypt');
const pool = require('../config/basedatos');

async function registrarBitacora(usuario, resultado, ip) {
  await pool.query(
    'INSERT INTO bitacora_accesos (usuario, resultado, ip) VALUES (?, ?, ?)',
    [usuario, resultado, ip]
  );
}

/**
 * Valida el usuario y la contrasena contra la tabla usuarios.
 *
 * La base ya no guarda la contrasena en texto plano, guarda su hash. Por eso la
 * consulta trae unicamente el hash y la comparacion se hace con bcrypt.
 */
async function iniciarSesion(req, res) {
  const usuario = (req.body.usuario || '').trim();
  const clave = req.body.clave || '';

  if (!usuario || !clave) {
    return res.status(400).json({ ok: false, mensaje: 'Complete usuario y contrasena.' });
  }

  const [filas] = await pool.query(
    'SELECT id, usuario, clave_hash, nombres, rol, activo FROM usuarios WHERE usuario = ?',
    [usuario]
  );

  const encontrado = filas[0];

  // Se responde el mismo mensaje si el usuario no existe o si la clave es
  // incorrecta, para no revelar cuales usuarios estan registrados.
  if (!encontrado || !encontrado.activo ||
      !(await bcrypt.compare(clave, encontrado.clave_hash))) {
    req.registrarFallo();
    await registrarBitacora(usuario, 'credenciales_invalidas', req.ip);
    return res.status(401).json({ ok: false, mensaje: 'Usuario o contrasena incorrectos.' });
  }

  req.limpiarFallos();
  await registrarBitacora(usuario, 'acceso_concedido', req.ip);

  res.json({
    ok: true,
    usuario: { id: encontrado.id, usuario: encontrado.usuario, nombres: encontrado.nombres, rol: encontrado.rol },
    siguiente: '/inicio'
  });
}

module.exports = { iniciarSesion };
