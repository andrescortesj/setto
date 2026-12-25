import { ErrorAplicacion } from './error-aplicacion.js';

/** No existe o no es visible para la persona. */
export class ErrorNoEncontrado extends ErrorAplicacion {
  constructor(mensaje, opciones = {}) {
    super(mensaje, { codigo: 'NO_ENCONTRADO', estadoHttp: 404, ...opciones });
  }
}
