import { rateLimit } from 'express-rate-limit';
import { ErrorAplicacion } from '../errores/error-aplicacion.js';

const UN_MINUTO_MS = 60_000;

/**
 * Crea un intermediario que limita las peticiones por minuto de cada dirección IP.
 * @param {number} maximo Peticiones permitidas por minuto.
 */
export function limitarPeticiones(maximo) {
  return rateLimit({
    windowMs: UN_MINUTO_MS,
    limit: maximo,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    handler: (_peticion, _respuesta, siguiente) =>
      siguiente(
        new ErrorAplicacion('Hiciste muchas solicitudes seguidas. Espera un minuto', {
          codigo: 'DEMASIADAS_PETICIONES',
          estadoHttp: 429,
        }),
      ),
  });
}
