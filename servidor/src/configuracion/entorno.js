import { z } from 'zod';

const LARGO_MINIMO_SECRETO = 48;
const PUERTO_MAXIMO = 65535;

const texto = z.string('es obligatoria').trim().min(1, 'es obligatoria');

const puerto = texto
  .transform(Number)
  .pipe(
    z
      .int('debe ser un número entero')
      .min(1, 'debe ser mayor que 0')
      .max(PUERTO_MAXIMO, `debe ser máximo ${PUERTO_MAXIMO}`),
  );

const esquemaEntorno = z.object({
  ENTORNO: z.enum(
    ['desarrollo', 'prueba', 'produccion'],
    'debe ser desarrollo, prueba o produccion',
  ),
  PUERTO: puerto,
  ORIGENES_PERMITIDOS: texto.transform((valor) =>
    valor
      .split(',')
      .map((origen) => origen.trim())
      .filter(Boolean),
  ),
  BD_SERVIDOR: texto,
  BD_PUERTO: puerto,
  BD_NOMBRE: texto,
  BD_USUARIO: texto,
  BD_CONTRASENA: texto,
  JWT_SECRETO: texto.min(
    LARGO_MINIMO_SECRETO,
    `debe tener mínimo ${LARGO_MINIMO_SECRETO} caracteres`,
  ),
  JWT_DURACION: texto,
  RUTA_ADJUNTOS: texto,
  DOMINIO_CORREO: texto,
  TZ: texto,
});

/**
 * Comprueba las variables de entorno y las entrega con el tipo correcto.
 * @param {Record<string, string|undefined>} variables Normalmente, process.env.
 * @returns {object} Variables listas para usar: los puertos son números y los orígenes, una lista.
 * @throws {Error} Si falta una variable o tiene un valor inválido. Nombra cada una, sin su valor.
 */
export function leerEntorno(variables) {
  const resultado = esquemaEntorno.safeParse(variables);
  if (resultado.success) return resultado.data;

  const problemas = resultado.error.issues.map(
    (problema) => `  - ${problema.path[0]}: ${problema.message}`,
  );
  throw new Error(
    `Revisa el archivo servidor/.env. Usa .env.ejemplo como guía:\n${problemas.join('\n')}`,
  );
}
