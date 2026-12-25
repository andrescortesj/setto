import { crearAplicacion } from './aplicacion.js';
import { crearControladores } from './composicion.js';
import { crearBaseDatos, crearGrupoConexiones } from './configuracion/base-datos.js';
import { leerEntorno } from './configuracion/entorno.js';
import { registrar } from './utilidades/registro.js';

function encender() {
  const entorno = leerEntorno(process.env);
  const grupo = crearGrupoConexiones(entorno);
  const aplicacion = crearAplicacion(entorno, crearControladores(crearBaseDatos(grupo)));

  const servidor = aplicacion.listen(entorno.PUERTO, (error) => {
    if (error) return detenerPorError(error);
    registrar('info', `API encendida en http://localhost:${entorno.PUERTO}/api/v1`);
  });

  // Al apagar, termina las peticiones en curso y cierra las conexiones con MySQL
  const apagar = () => servidor.close(() => grupo.end());
  process.once('SIGINT', apagar);
  process.once('SIGTERM', apagar);
}

function detenerPorError(error) {
  process.stderr.write(`\nEl servidor no pudo encender.\n${error.message}\n\n`);
  process.exit(1);
}

try {
  encender();
} catch (error) {
  detenerPorError(error);
}
