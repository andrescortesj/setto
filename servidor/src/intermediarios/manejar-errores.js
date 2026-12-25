import { ErrorAplicacion } from '../errores/error-aplicacion.js';
import { ErrorNoEncontrado } from '../errores/error-no-encontrado.js';
import { ErrorValidacion } from '../errores/error-validacion.js';
import { registrar } from '../utilidades/registro.js';

// Códigos con los que MySQL o la red avisan que no hay conexión con la base de datos
const CODIGOS_SIN_BASE_DATOS = new Set([
  'ECONNREFUSED',
  'ECONNRESET',
  'ENOTFOUND',
  'EPIPE',
  'ETIMEDOUT',
  'PROTOCOL_CONNECTION_LOST',
  'PUBLIC_KEY_RETRIEVAL_NOT_ALLOWED',
  'ER_ACCESS_DENIED_ERROR',
  'ER_BAD_DB_ERROR',
  'ER_CON_COUNT_ERROR',
  'ER_DBACCESS_DENIED_ERROR',
]);

/** Responde 404 cuando ninguna ruta coincide con la dirección. */
export function rutaNoEncontrada() {
  throw new ErrorNoEncontrado('No encontramos lo que buscas');
}

/**
 * Último intermediario: convierte cualquier error en el JSON acordado.
 * Express lo reconoce porque recibe cuatro parámetros, por eso no se puede quitar el último.
 */
export function manejarErrores(error, peticion, respuesta, siguiente) {
  // Si la respuesta ya empezó a enviarse, solo Express puede cerrarla
  if (respuesta.headersSent) return siguiente(error);

  const errorConocido = traducirError(error);
  if (errorConocido !== error && errorConocido.estadoHttp >= 500) {
    registrar('error', error.message || 'Falla sin descripción', {
      id_peticion: peticion.id_peticion,
      metodo: peticion.method,
      ruta: peticion.path,
      codigo: error.code,
      traza: error.stack,
    });
  }

  respuesta.status(errorConocido.estadoHttp).json({
    error: {
      codigo: errorConocido.codigo,
      mensaje: errorConocido.message,
      detalles: errorConocido.detalles,
      id_peticion: peticion.id_peticion,
    },
  });
}

/** Cambia un error técnico por uno que la persona entienda, sin revelar detalles internos. */
function traducirError(error) {
  if (error instanceof ErrorAplicacion) return error;

  if (CODIGOS_SIN_BASE_DATOS.has(error.code)) {
    return new ErrorAplicacion('El servicio no está disponible. Intenta en unos minutos', {
      codigo: 'SERVICIO_NO_DISPONIBLE',
      estadoHttp: 503,
    });
  }

  // Express marca así las peticiones mal escritas, como un JSON incompleto o demasiado grande
  if (error.status >= 400 && error.status < 500) {
    return new ErrorValidacion('No pudimos leer los datos enviados');
  }

  return new ErrorAplicacion('Algo falló de nuestro lado. Intenta de nuevo', {
    codigo: 'ERROR_INTERNO',
    estadoHttp: 500,
  });
}
