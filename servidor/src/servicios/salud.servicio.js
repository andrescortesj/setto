/** Informa si el sistema puede atender. */
export class ServicioSalud {
  #comprobarConexion;
  #version;

  /**
   * @param {object} dependencias
   * @param {() => Promise<void>} dependencias.comprobarConexion Falla si MySQL no responde.
   * @param {string} dependencias.version
   */
  constructor({ comprobarConexion, version }) {
    this.#comprobarConexion = comprobarConexion;
    this.#version = version;
  }

  /**
   * @returns {Promise<{estado: string, base_datos: string, version: string}>}
   * @throws El error de conexión, si la base de datos no responde.
   */
  async consultar() {
    await this.#comprobarConexion();
    return { estado: 'disponible', base_datos: 'conectada', version: this.#version };
  }
}
