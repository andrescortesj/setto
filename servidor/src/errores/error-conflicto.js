import { ErrorAplicacion } from './error-aplicacion.js';

/** Dato repetido o cambio simultáneo. */
export class ErrorConflicto extends ErrorAplicacion {
  constructor(mensaje, opciones = {}) {
    super(mensaje, { codigo: 'DATO_DUPLICADO', estadoHttp: 409, ...opciones });
  }
}
