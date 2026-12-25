import { describe, expect, it } from 'vitest';
import { ErrorAplicacion } from './error-aplicacion.js';
import { ErrorAutenticacion } from './error-autenticacion.js';
import { ErrorConflicto } from './error-conflicto.js';
import { ErrorNoEncontrado } from './error-no-encontrado.js';
import { ErrorPermiso } from './error-permiso.js';
import { ErrorRegla } from './error-regla.js';
import { ErrorValidacion } from './error-validacion.js';

describe('errores de negocio', () => {
  it.each([
    [ErrorValidacion, 400, 'DATOS_INVALIDOS'],
    [ErrorAutenticacion, 401, 'SESION_INVALIDA'],
    [ErrorPermiso, 403, 'SIN_PERMISO'],
    [ErrorNoEncontrado, 404, 'NO_ENCONTRADO'],
    [ErrorConflicto, 409, 'DATO_DUPLICADO'],
    [ErrorRegla, 422, 'REGLA_INCUMPLIDA'],
  ])('%o usa su estado HTTP y su código', (Clase, estadoHttp, codigo) => {
    const error = new Clase('Mensaje para la persona');

    expect(error).toBeInstanceOf(ErrorAplicacion);
    expect(error).toMatchObject({ message: 'Mensaje para la persona', estadoHttp, codigo });
  });

  it('permite un código y un estado propios', () => {
    const error = new ErrorAutenticacion('Espera 15 minutos', {
      codigo: 'CUENTA_BLOQUEADA',
      estadoHttp: 423,
    });

    expect(error).toMatchObject({ codigo: 'CUENTA_BLOQUEADA', estadoHttp: 423 });
  });
});
