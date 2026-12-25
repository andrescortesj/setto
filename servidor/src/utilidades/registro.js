/**
 * Escribe una línea en el registro del servidor, en formato JSON.
 * No se deben enviar contraseñas, credenciales ni documentos.
 * @param {'info'|'error'} nivel
 * @param {string} mensaje
 * @param {object} [datos] Información adicional.
 */
export function registrar(nivel, mensaje, datos = {}) {
  const linea = JSON.stringify({ fecha: new Date().toISOString(), nivel, mensaje, ...datos });
  const salida = nivel === 'error' ? process.stderr : process.stdout;
  salida.write(`${linea}\n`);
}
