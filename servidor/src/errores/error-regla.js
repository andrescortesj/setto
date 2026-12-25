import { ErrorAplicacion } from './error-aplicacion.js';

/** Los datos son válidos, pero una regla del negocio lo impide. */
export class ErrorRegla extends ErrorAplicacion {
  constructor(mensaje, opciones = {}) {
    super(mensaje, { codigo: 'REGLA_INCUMPLIDA', estadoHttp: 422, ...opciones });
  }
}
