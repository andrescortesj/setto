import { randomBytes } from 'node:crypto';

const BYTES_IDENTIFICADOR = 6;

/** Da a cada petición un código único, que permite encontrar su error en el registro. */
export function identificarPeticion(peticion, respuesta, siguiente) {
  peticion.id_peticion = randomBytes(BYTES_IDENTIFICADOR).toString('hex');
  respuesta.set('X-Id-Peticion', peticion.id_peticion);
  siguiente();
}
