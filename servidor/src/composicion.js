import paquete from '../package.json' with { type: 'json' };
import { ControladorSalud } from './controladores/salud.controlador.js';
import { ServicioSalud } from './servicios/salud.servicio.js';

/**
 * Único lugar donde se crean y conectan repositorios, servicios y controladores.
 * @param {object} baseDatos Resultado de crearBaseDatos.
 */
export function crearControladores(baseDatos) {
  const servicioSalud = new ServicioSalud({
    comprobarConexion: baseDatos.comprobarConexion,
    version: paquete.version,
  });

  return { salud: new ControladorSalud({ servicioSalud }) };
}
