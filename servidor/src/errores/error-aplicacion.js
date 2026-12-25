/**
 * Base de los errores que la persona puede entender. No se usa directamente en los servicios:
 * se lanza una de las clases que heredan de ella.
 */
export class ErrorAplicacion extends Error {
  /**
   * @param {string} mensaje Texto listo para mostrar a la persona.
   * @param {object} opciones
   * @param {string} opciones.codigo Código de la tabla de errores de la API.
   * @param {number} opciones.estadoHttp
   * @param {{campo: string, mensaje: string}[]} [opciones.detalles] Campos por corregir.
   */
  constructor(mensaje, { codigo, estadoHttp, detalles }) {
    super(mensaje);
    this.name = this.constructor.name;
    this.codigo = codigo;
    this.estadoHttp = estadoHttp;
    this.detalles = detalles;
  }
}
