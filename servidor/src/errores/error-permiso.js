import { ErrorAplicacion } from './error-aplicacion.js';

/** El rol o la condición de la persona no lo permite. */
export class ErrorPermiso extends ErrorAplicacion {
  constructor(mensaje, opciones = {}) {
    super(mensaje, { codigo: 'SIN_PERMISO', estadoHttp: 403, ...opciones });
  }
}
