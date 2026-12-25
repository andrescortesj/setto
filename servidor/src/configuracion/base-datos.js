import mysql from 'mysql2/promise';

const MAXIMO_CONEXIONES = 10;
const ESPERA_CONEXION_MS = 5000;
const ZONA_COLOMBIA = '-05:00';
const DIRECCIONES_LOCALES = ['localhost', '127.0.0.1', '::1'];

/**
 * Crea el grupo de conexiones con MySQL. Todavía no se conecta: lo hace con la primera consulta.
 * @param {object} entorno Resultado de leerEntorno.
 * @returns {import('mysql2/promise').Pool}
 */
export function crearGrupoConexiones(entorno) {
  return mysql.createPool({
    host: entorno.BD_SERVIDOR,
    port: entorno.BD_PUERTO,
    database: entorno.BD_NOMBRE,
    user: entorno.BD_USUARIO,
    password: entorno.BD_CONTRASENA,
    connectionLimit: MAXIMO_CONEXIONES,
    connectTimeout: ESPERA_CONEXION_MS,
    timezone: ZONA_COLOMBIA,
    // Pedir la clave pública sin cifrado es seguro solo si la conexión no sale de este equipo.
    // En otro servidor, alguien en la red podría cambiarla y descubrir la contraseña.
    allowPublicKeyRetrieval: DIRECCIONES_LOCALES.includes(entorno.BD_SERVIDOR),
  });
}

/**
 * Reúne las operaciones comunes sobre la base de datos.
 * @param {import('mysql2/promise').Pool} grupo
 */
export function crearBaseDatos(grupo) {
  /**
   * Ejecuta varias escrituras que se guardan todas o ninguna.
   * @param {(conexion: object) => Promise<any>} funcion Recibe la conexión que debe usar.
   * @returns {Promise<any>} Lo que devuelva la función.
   * @throws El mismo error de la función, después de deshacer los cambios.
   */
  async function ejecutarTransaccion(funcion) {
    const conexion = await grupo.getConnection();
    try {
      await conexion.beginTransaction();
      const resultado = await funcion(conexion);
      await conexion.commit();
      conexion.release();
      return resultado;
    } catch (error) {
      await deshacer(conexion);
      throw error;
    }
  }

  /**
   * Comprueba que MySQL responda.
   * @throws El error de MySQL si no hay conexión.
   */
  async function comprobarConexion() {
    const conexion = await grupo.getConnection();
    try {
      await conexion.ping();
    } finally {
      conexion.release();
    }
  }

  return { grupo, ejecutarTransaccion, comprobarConexion };
}

/**
 * Deshace la transacción y devuelve la conexión al grupo. Si tampoco se puede deshacer, la conexión
 * está dañada: se descarta y MySQL deshace los cambios al cerrarla. Así quien llamó recibe el error
 * original, que es el que explica el problema.
 */
async function deshacer(conexion) {
  try {
    await conexion.rollback();
    conexion.release();
  } catch {
    conexion.destroy();
  }
}
