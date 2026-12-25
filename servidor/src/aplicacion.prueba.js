import peticionDePrueba from 'supertest';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { crearAplicacion } from './aplicacion.js';
import { crearControladores } from './composicion.js';

const ORIGEN = 'http://localhost:5173';
const SALUD = '/api/v1/salud';

function crear({ comprobarConexion = async () => {}, ENTORNO = 'prueba' } = {}) {
  const entorno = { ENTORNO, ORIGENES_PERMITIDOS: [ORIGEN] };
  return crearAplicacion(entorno, crearControladores({ comprobarConexion }));
}

function crearErrorConCodigo(codigo) {
  return Object.assign(new Error('detalle interno'), { code: codigo });
}

let registroErrores;

beforeEach(() => {
  registroErrores = vi.spyOn(process.stderr, 'write').mockReturnValue(true);
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('GET /salud', () => {
  it('informa que el sistema está disponible', async () => {
    const respuesta = await peticionDePrueba(crear()).get(SALUD);

    expect(respuesta.status).toBe(200);
    expect(respuesta.body).toEqual({
      datos: {
        estado: 'disponible',
        base_datos: 'conectada',
        version: expect.stringMatching(/^\d+\.\d+\.\d+$/),
      },
    });
  });

  it.each([
    'ECONNREFUSED',
    'ER_ACCESS_DENIED_ERROR',
    'ER_BAD_DB_ERROR',
    'PUBLIC_KEY_RETRIEVAL_NOT_ALLOWED',
  ])('responde 503 sin detalles internos cuando MySQL falla con %s', async (codigo) => {
    const comprobarConexion = () => Promise.reject(crearErrorConCodigo(codigo));

    const respuesta = await peticionDePrueba(crear({ comprobarConexion })).get(SALUD);

    expect(respuesta.status).toBe(503);
    expect(respuesta.body.error.codigo).toBe('SERVICIO_NO_DISPONIBLE');
    expect(respuesta.text).not.toContain('detalle interno');
    expect(registroErrores.mock.calls[0][0]).toContain(respuesta.body.error.id_peticion);
  });
});

describe('errores', () => {
  it('responde 500 y guarda la causa cuando algo inesperado falla', async () => {
    const comprobarConexion = () => Promise.reject(new Error('detalle interno'));

    const respuesta = await peticionDePrueba(crear({ comprobarConexion })).get(SALUD);

    expect(respuesta.status).toBe(500);
    expect(respuesta.body.error.codigo).toBe('ERROR_INTERNO');
    expect(respuesta.text).not.toContain('detalle interno');
    expect(registroErrores.mock.calls[0][0]).toContain('detalle interno');
  });

  it('responde 404 en una dirección que no existe', async () => {
    const respuesta = await peticionDePrueba(crear()).get('/api/v1/no-existe');

    expect(respuesta.status).toBe(404);
    expect(respuesta.body.error.codigo).toBe('NO_ENCONTRADO');
  });

  it.each([
    ['incompleto', '{ "correo": '],
    ['de más de 100 KB', JSON.stringify({ texto: 'a'.repeat(101 * 1024) })],
  ])('responde 400 con un JSON %s', async (_caso, cuerpo) => {
    const respuesta = await peticionDePrueba(crear())
      .post(SALUD)
      .type('application/json')
      .send(cuerpo);

    expect(respuesta.status).toBe(400);
    expect(respuesta.body.error.codigo).toBe('DATOS_INVALIDOS');
  });
});

describe('intermediarios generales', () => {
  it('da un código distinto a cada petición', async () => {
    const aplicacion = crear();
    const primera = await peticionDePrueba(aplicacion).get(SALUD);
    const segunda = await peticionDePrueba(aplicacion).get(SALUD);

    expect(primera.headers['x-id-peticion']).toMatch(/^[0-9a-f]{12}$/);
    expect(segunda.headers['x-id-peticion']).not.toBe(primera.headers['x-id-peticion']);
  });

  it('permite el origen conocido y no el desconocido', async () => {
    const aplicacion = crear();
    const conocido = await peticionDePrueba(aplicacion).get(SALUD).set('Origin', ORIGEN);
    const ajeno = await peticionDePrueba(aplicacion).get(SALUD).set('Origin', 'https://otro.test');

    expect(conocido.headers['access-control-allow-origin']).toBe(ORIGEN);
    expect(ajeno.headers['access-control-allow-origin']).toBeUndefined();
  });

  it('agrega cabeceras de seguridad y no revela que usa Express', async () => {
    const respuesta = await peticionDePrueba(crear()).get(SALUD);

    expect(respuesta.headers['x-content-type-options']).toBe('nosniff');
    expect(respuesta.headers['x-powered-by']).toBeUndefined();
  });

  it('responde 429 desde la petición 101 en el mismo minuto', async () => {
    const aplicacion = crear();
    for (let numero = 1; numero <= 100; numero += 1) {
      const respuesta = await peticionDePrueba(aplicacion).get(SALUD);
      expect(respuesta.status).toBe(200);
    }

    const respuesta = await peticionDePrueba(aplicacion).get(SALUD);

    expect(respuesta.status).toBe(429);
    expect(respuesta.body.error.codigo).toBe('DEMASIADAS_PETICIONES');
  });

  it('en producción cuenta por la IP de cada persona y no por la de Caddy', async () => {
    const aplicacion = crear({ ENTORNO: 'produccion' });
    for (let numero = 1; numero <= 101; numero += 1) {
      await peticionDePrueba(aplicacion).get(SALUD).set('X-Forwarded-For', '203.0.113.1');
    }

    const otraPersona = await peticionDePrueba(aplicacion)
      .get(SALUD)
      .set('X-Forwarded-For', '203.0.113.2');

    expect(otraPersona.status).toBe(200);
  });
});
