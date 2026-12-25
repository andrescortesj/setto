import { ErrorAplicacion } from './error-aplicacion.js';

/** Los datos no cumplen el formato. */
export class ErrorValidacion extends ErrorAplicacion {
  constructor(mensaje, opciones = {}) {
    super(mensaje, { codigo: 'DATOS_INVALIDOS', estadoHttp: 400, ...opciones });
  }
}
