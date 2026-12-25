import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { identificarPeticion } from './intermediarios/identificar-peticion.js';
import { limitarPeticiones } from './intermediarios/limitar-peticiones.js';
import { manejarErrores, rutaNoEncontrada } from './intermediarios/manejar-errores.js';
import { crearRutasSalud } from './rutas/salud.rutas.js';

const RUTA_BASE = '/api/v1';
const PETICIONES_POR_MINUTO = 100;
const TAMANO_MAXIMO_JSON = '100kb';

/**
 * Arma la API, sin encenderla. Así las pruebas la usan sin ocupar un puerto.
 * El orden importa: cada petición pasa por los intermediarios de arriba hacia abajo.
 * @param {object} entorno Resultado de leerEntorno.
 * @param {object} controladores Resultado de crearControladores.
 */
export function crearAplicacion(entorno, controladores) {
  const aplicacion = express();

  // En producción todo llega a través de Caddy. Sin esto, todas las personas tendrían la IP de Caddy
  if (entorno.ENTORNO === 'produccion') aplicacion.set('trust proxy', 1);

  aplicacion.use(identificarPeticion);
  aplicacion.use(helmet());
  aplicacion.use(cors({ origin: entorno.ORIGENES_PERMITIDOS, exposedHeaders: ['X-Id-Peticion'] }));
  aplicacion.use(limitarPeticiones(PETICIONES_POR_MINUTO));
  aplicacion.use(express.json({ limit: TAMANO_MAXIMO_JSON }));

  aplicacion.use(RUTA_BASE, crearRutasSalud(controladores.salud));

  aplicacion.use(rutaNoEncontrada);
  aplicacion.use(manejarErrores);
  return aplicacion;
}
