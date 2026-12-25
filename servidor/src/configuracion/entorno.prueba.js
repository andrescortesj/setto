import { describe, expect, it } from 'vitest';
import { leerEntorno } from './entorno.js';

const VARIABLES = {
  ENTORNO: 'prueba',
  PUERTO: '3000',
  ORIGENES_PERMITIDOS: 'http://localhost:5173, https://localhost',
  BD_SERVIDOR: 'localhost',
  BD_PUERTO: '3306',
  BD_NOMBRE: 'setto',
  BD_USUARIO: 'setto_app',
  BD_CONTRASENA: 'solo-para-pruebas',
  JWT_SECRETO: 'x'.repeat(48),
  JWT_DURACION: '8h',
  RUTA_ADJUNTOS: './adjuntos',
  DOMINIO_CORREO: 'altavela.com.co',
  TZ: 'America/Bogota',
};

describe('leerEntorno', () => {
  it('convierte los puertos en números y los orígenes en una lista', () => {
    const entorno = leerEntorno(VARIABLES);

    expect(entorno.PUERTO).toBe(3000);
    expect(entorno.BD_PUERTO).toBe(3306);
    expect(entorno.ORIGENES_PERMITIDOS).toEqual(['http://localhost:5173', 'https://localhost']);
  });

  it.each(Object.keys(VARIABLES))('nombra la variable %s cuando falta', (nombre) => {
    const incompletas = { ...VARIABLES, [nombre]: undefined };

    expect(() => leerEntorno(incompletas)).toThrow(`- ${nombre}: `);
  });

  it.each([
    ['BD_CONTRASENA', '', 'es obligatoria'],
    ['PUERTO', 'tres mil', 'debe ser un número entero'],
    ['PUERTO', '70000', 'debe ser máximo 65535'],
    ['ENTORNO', 'pruebas', 'debe ser desarrollo, prueba o produccion'],
  ])('rechaza %s con el valor "%s"', (nombre, valor, mensaje) => {
    expect(() => leerEntorno({ ...VARIABLES, [nombre]: valor })).toThrow(`- ${nombre}: ${mensaje}`);
  });

  it('exige un secreto de 48 caracteres y no lo muestra en el mensaje', () => {
    const secretoCorto = 'z'.repeat(47);
    let mensaje = '';

    try {
      leerEntorno({ ...VARIABLES, JWT_SECRETO: secretoCorto });
    } catch (error) {
      mensaje = error.message;
    }

    expect(mensaje).toContain('JWT_SECRETO: debe tener mínimo 48 caracteres');
    expect(mensaje).not.toContain(secretoCorto);
  });
});
