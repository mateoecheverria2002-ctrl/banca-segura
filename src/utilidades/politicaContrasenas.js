// Reglas de la politica de contrasenas del sistema.
// Se centralizan aqui para que el registro, el cambio de clave y el manual
// de validacion usen exactamente los mismos criterios.

const LONGITUD_MINIMA = 12;
const LONGITUD_MAXIMA = 64;

// Anexo A del manual de validacion de contrasenas.
// Si se agrega una clave aqui, hay que agregarla tambien en el manual.
const CLAVES_PROHIBIDAS = [
  '123456', '12345678', 'password', 'contrasena', 'contraseña',
  'admin', 'admin123', 'qwerty', 'banca2026', 'bancasegura',
  'usuario', '1234', 'cambiame', 'ucacue', 'cuenca',
  'ecuador', 'pichincha', 'guayaquil', 'quito', 'iloveyou',
  'letmein', 'welcome', 'abc123', 'sistema', 'banco2026'
];

function tieneSecuenciaObvia(clave) {
  const minuscula = clave.toLowerCase();
  const secuencias = ['abcd', 'qwer', '1234', '0000', 'aaaa'];
  return secuencias.some(s => minuscula.includes(s));
}

/**
 * Evalua una contrasena contra la politica.
 * Devuelve la lista de reglas que no se cumplen. Si el arreglo llega vacio,
 * la contrasena es aceptada.
 */
function validar(clave, datosUsuario = {}) {
  const errores = [];

  if (typeof clave !== 'string' || clave.length < LONGITUD_MINIMA) {
    errores.push(`Debe tener al menos ${LONGITUD_MINIMA} caracteres.`);
  }
  if (clave.length > LONGITUD_MAXIMA) {
    errores.push(`No debe superar los ${LONGITUD_MAXIMA} caracteres.`);
  }
  if (!/[A-Z]/.test(clave)) {
    errores.push('Debe incluir al menos una letra mayuscula.');
  }
  if (!/[a-z]/.test(clave)) {
    errores.push('Debe incluir al menos una letra minuscula.');
  }
  if (!/[0-9]/.test(clave)) {
    errores.push('Debe incluir al menos un numero.');
  }
  if (!/[^A-Za-z0-9]/.test(clave)) {
    errores.push('Debe incluir al menos un caracter especial.');
  }
  if (/\s/.test(clave)) {
    errores.push('No debe contener espacios.');
  }
  if (CLAVES_PROHIBIDAS.includes(clave.toLowerCase())) {
    errores.push('La contrasena esta en la lista de claves prohibidas.');
  }
  if (tieneSecuenciaObvia(clave)) {
    errores.push('No debe contener secuencias obvias (1234, abcd, qwer, 0000).');
  }
  if (datosUsuario.usuario && clave.toLowerCase().includes(datosUsuario.usuario.toLowerCase())) {
    errores.push('No debe contener el nombre de usuario.');
  }

  return errores;
}

module.exports = { validar, LONGITUD_MINIMA, LONGITUD_MAXIMA };
