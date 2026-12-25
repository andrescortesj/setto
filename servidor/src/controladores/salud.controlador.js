/** Recibe las peticiones de salud y entrega la respuesta. */
export class ControladorSalud {
  #servicioSalud;

  constructor({ servicioSalud }) {
    this.#servicioSalud = servicioSalud;
  }

  // Es una función flecha para conservar "this" cuando Express la llama
  consultar = async (_peticion, respuesta) => {
    respuesta.json({ datos: await this.#servicioSalud.consultar() });
  };
}
