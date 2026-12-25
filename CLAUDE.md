# Proyecto Setto

Mesa de ayuda e inventario TI para Distribuidora Altavela S.A.S. (empresa ficticia). Lo construye un equipo de tres aprendices principiantes.

Antes de trabajar en el software, lee [README.md](README.md): es el documento maestro y contiene el mapa de todos los demás.

## Reglas innegociables

1. **Solo JavaScript (ES6+).** Nada de TypeScript, archivos `.ts` o `.tsx`, ni otros lenguajes de programación. HTML, CSS y SQL solo donde la plataforma los exige.
2. **Todo en español:** interfaz, comentarios, commits, archivos, variables, funciones, clases, tablas, columnas y rutas. En identificadores, sin tildes ni `ñ` (`contrasena`, `anio`). Excepción: nombres impuestos por una herramienta (`package.json`, `src`, el prefijo `use` de React).
3. **Capas separadas:** `cliente/` (interfaz), `servidor/` (reglas y API) y `base-datos/` (esquema). La interfaz no conoce SQL, los servicios no escriben SQL y los repositorios no deciden reglas.
4. **Un dato, un nombre:** el campo se llama igual en la tabla, el JSON y la pantalla, en `snake_case`. Variables y funciones locales en `camelCase`.
5. **Stack cerrado:** el de la sección 5 de `README.md`. No agregues librerías ni cambies versiones sin aprobación del equipo.
6. **Los contratos mandan:** la API sigue `docs/06-api/02-contratos-api.md` y la base de datos sigue `docs/04-base-datos/02-diccionario-datos.md`. Si algo debe cambiar, primero se cambia el documento.
7. **Alcance cerrado:** no agregues funciones que no estén en las 25 historias de usuario.
8. **Seguridad:** SQL siempre parametrizado, permisos verificados en el servidor y ningún secreto en el repositorio.

## El nombre

En textos se escribe **Setto**. En identificadores técnicos se escribe `setto`: repositorio, base de datos y cuentas como `setto_app`.

## Qué leer según la tarea

| Tarea | Documento |
|---|---|
| Entender una historia | `docs/02-requisitos/02-historias-usuario.md` |
| Aplicar una regla, un estado o un cálculo de SLA | `docs/02-requisitos/03-reglas-negocio-y-flujos.md` |
| Crear o usar un punto de acceso | `docs/06-api/01-convenciones-api.md` y `02-contratos-api.md` |
| Crear una tabla o una consulta | `docs/04-base-datos/02-diccionario-datos.md` |
| Construir una pantalla | `docs/05-interfaz/03-pantallas.md` y `01-identidad-y-usabilidad.md` |
| Ubicar un archivo, una variable de entorno o una orden | `docs/07-ingenieria/01-entorno-y-estructura.md` |
| Escribir una prueba | `docs/08-pruebas/01-plan-pruebas.md` |

Lee solo lo que la tarea necesita.

## Forma de trabajar

- Explica en lenguaje sencillo, antes de crear cada archivo, y prefiere código claro a código corto.
- Si no sabes qué integrante trabaja, pregúntalo y lee su archivo: `docs/10-equipo/rol-1-servidor.md`, `rol-2-interfaz.md` o `rol-3-datos-calidad.md`. No toques archivos de otro rol.
- Trabaja una historia a la vez, con su prueba, en una rama según `docs/07-ingenieria/03-git-y-github.md`.
- Sigue `docs/07-ingenieria/02-estandar-codificacion.md`.
- Si dos documentos se contradicen, dilo y pregunta cuál vale. No elijas en silencio.

## Antes de dar algo por terminado

Ejecuta `npm run revisar` y `npm test`. Si algo falla o no se pudo probar, dilo con claridad.
