import { ErrorAplicacion } from './error-aplicacion.js';

/** No hay sesión válida o las credenciales fallan. */
export class ErrorAutenticacion extends ErrorAplicacion {
  constructor(mensaje, opciones = {}) {
    super(mensaje, { codigo: 'SESION_INVALIDA', estadoHttp: 401, ...opciones });
  }
}
