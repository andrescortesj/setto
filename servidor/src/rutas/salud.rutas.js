import { Router } from 'express';

/** Punto de acceso 50. Es público: lo consulta la vigilancia del servicio. */
export function crearRutasSalud(controladorSalud) {
  const rutas = Router();
  rutas.get('/salud', controladorSalud.consultar);
  return rutas;
}
