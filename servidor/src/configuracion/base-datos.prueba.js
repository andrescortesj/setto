import { beforeEach, describe, expect, it, vi } from 'vitest';
import { crearBaseDatos, crearGrupoConexiones } from './base-datos.js';

let pasos;
let conexion;
let baseDatos;

function anotar(paso) {
  return vi.fn(async () => {
    pasos.push(paso);
  });
}

beforeEach(() => {
  pasos = [];
  conexion = {
    beginTransaction: anotar('iniciar'),
    commit: anotar('confirmar'),
    rollback: anotar('deshacer'),
    ping: anotar('comprobar'),
    release: anotar('devolver'),
    destroy: anotar('descartar'),
  };
  baseDatos = crearBaseDatos({ getConnection: async () => conexion });
});

describe('crearGrupoConexiones', () => {
  it.each([
    ['localhost', true],
    ['127.0.0.1', true],
    ['bd', false],
    ['localhost.otro.test', false],
  ])(
    'con el servidor %s, permitir la clave pública sin cifrado es %s',
    async (servidor, permite) => {
      const grupo = crearGrupoConexiones({ BD_SERVIDOR: servidor, BD_PUERTO: 3306 });

      expect(grupo.pool.config.connectionConfig.allowPublicKeyRetrieval).toBe(permite);
      await grupo.end();
    },
  );
});

describe('ejecutarTransaccion', () => {
  it('confirma, devuelve la conexión y entrega el resultado', async () => {
    const resultado = await baseDatos.ejecutarTransaccion(async (recibida) => {
      expect(recibida).toBe(conexion);
      pasos.push('escribir');
      return 7;
    });

    expect(resultado).toBe(7);
    expect(pasos).toEqual(['iniciar', 'escribir', 'confirmar', 'devolver']);
  });

  it('deshace los cambios y conserva el error cuando algo falla', async () => {
    const error = new Error('falló la segunda escritura');

    await expect(baseDatos.ejecutarTransaccion(() => Promise.reject(error))).rejects.toBe(error);
    expect(pasos).toEqual(['iniciar', 'deshacer', 'devolver']);
  });

  it('descarta la conexión dañada y conserva el error original', async () => {
    const error = new Error('se perdió la conexión');
    conexion.rollback.mockRejectedValue(new Error('no se pudo deshacer'));

    await expect(baseDatos.ejecutarTransaccion(() => Promise.reject(error))).rejects.toBe(error);
    expect(pasos).toEqual(['iniciar', 'descartar']);
  });
});

describe('comprobarConexion', () => {
  it('devuelve la conexión al grupo aunque MySQL no responda', async () => {
    conexion.ping.mockRejectedValue(new Error('sin respuesta'));

    await expect(baseDatos.comprobarConexion()).rejects.toThrow('sin respuesta');
    expect(pasos).toEqual(['devolver']);
  });
});
