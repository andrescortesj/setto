# Estándar de codificación

> Setto · JavaScript ES6+ · Versión 1.0 · 24 de diciembre de 2026

## 1. Principios

1. El código se escribe para que lo lea un compañero principiante.
2. Un nombre claro vale más que un comentario.
3. Funciones cortas que hacen una sola cosa.
4. Si dos partes hacen lo mismo de forma distinta, una está mal.

## 2. Idioma

- Todo en español: nombres, comentarios y mensajes.
- En identificadores, archivos y rutas, sin tildes ni `ñ`: `contrasena`, `anio`, `tamano`, `sesion`.
- En textos visibles y comentarios, ortografía completa.
- Se conservan en inglés las palabras del lenguaje y los nombres que impone una herramienta: `src`, `package.json`, `main.jsx`, `index.html`, `public`, `README.md`, `useState`.

## 3. Nombres

| Elemento | Estilo | Ejemplo | Evitar |
|---|---|---|---|
| Variable | `camelCase`, sustantivo | `ticketsPendientes` | `tp`, `data` |
| Verdadero o falso | `es`, `esta`, `tiene`, `puede`, `debe` | `estaVencido` | `vencido2` |
| Función | `camelCase`, verbo en infinitivo | `calcularPrioridad` | `prioridad` |
| Constante fija | `MAYUSCULAS_CON_GUION` | `MAXIMO_ADJUNTOS` | `max` |
| Clase | `PascalCase`, sustantivo | `ServicioTickets` | `ticketsService` |
| Campo privado | `#` y `camelCase` | `#repositorioTickets` | `_repo` |
| Componente React | `PascalCase` | `SemaforoSla` | `semaforo` |
| Gancho de React | `use` y `PascalCase` | `useSesion` | `sesionHook` |
| Función recibida por un componente | `al` y verbo | `alGuardar` | `onSave` |
| Función que maneja un evento | `manejar` y evento | `manejarEnvio` | `click1` |
| Campo de datos | `snake_case`, igual a la columna | `ticket.fecha_cierre` | `ticket.fechaCierre` |
| Ruta de API | minúsculas y guion medio | `/tipos-activo` | `/TiposActivo` |
| Tabla y columna | `snake_case` | `historial_tickets` | `HistorialTickets` |
| Variable de entorno | `MAYUSCULAS_CON_GUION` | `BD_SERVIDOR` | `bdHost` |

El prefijo `use` es obligatorio: React lo necesita para reconocer un gancho.

**Por qué los datos van en `snake_case`.** Un campo se llama igual en la tabla, el JSON y la pantalla. No hay conversiones y se encuentra con una sola búsqueda en todo el proyecto.

### 3.1 Archivos y carpetas

| Tipo | Patrón | Ejemplo |
|---|---|---|
| Carpeta | minúsculas y guion medio | `datos-simulados/` |
| Servidor | `modulo.capa.js` | `tickets.servicio.js`, `activos.repositorio.js` |
| Llamadas a la API | `modulo.api.js` | `tickets.api.js` |
| Componente o página | `PascalCase.jsx` | `DetalleTicket.jsx` |
| Gancho | igual a la función | `useSesion.js` |
| Prueba | mismo nombre y `.prueba` | `sla.servicio.prueba.js` |
| Migración | número de 3 cifras y tema | `004-tickets.sql` |

Capas del servidor: `rutas`, `controlador`, `servicio`, `repositorio` y `validacion`.

## 4. Formato

Lo aplica Prettier. Nadie lo discute ni lo corrige a mano.

| Regla | Valor |
|---|---|
| Sangría | 2 espacios |
| Comillas | Simples. Dobles en JSX |
| Punto y coma | Siempre |
| Ancho de línea | 100 |
| Coma final | En listas de varias líneas |

## 5. Reglas del lenguaje

| Regla | Razón |
|---|---|
| `const` por defecto, `let` si cambia, nunca `var` | Evita cambios accidentales |
| `===` y `!==` | Evita conversiones inesperadas |
| Módulos `import` y `export` con nombre | Se busca y se renombra fácil |
| `async` y `await`, no cadenas de `.then` | Se lee de arriba abajo |
| Salir temprano con `return` o `throw` | Evita condicionales anidados |
| Máximo 3 parámetros. Si son más, un objeto | Se entiende al llamar |
| Funciones de hasta 40 líneas y archivos de hasta 300 | Señal para dividir |
| Sin números sueltos: constante con nombre | `HORAS_POR_DIA_HABIL` explica, `10` no |
| Sin código comentado | Git guarda la historia |
| Sin `console.log` en `desarrollo` ni en `principal` | Se usa el registro del servidor |

**ESLint** marca como error: variables sin usar, `var`, `==`, promesas sin esperar en el servidor, ganchos mal usados y dependencias faltantes en efectos.

### 5.1 Ejemplo de estilo

```js
/**
 * Calcula la prioridad a partir del impacto y la urgencia (RN-07).
 * @param {'bajo'|'medio'|'alto'} impacto
 * @param {'baja'|'media'|'alta'} urgencia
 * @returns {'critica'|'alta'|'media'|'baja'}
 */
```

El ejemplo muestra solo el comentario. La función se escribe durante la construcción.

## 6. Comentarios

| Cuándo | Cómo |
|---|---|
| Funciones de servicios, repositorios y utilidades | JSDoc: qué hace, parámetros, resultado y errores |
| Regla de negocio | Citar el código: `RN-15` |
| Decisión poco evidente | Explicar **por qué**, no qué |
| Componentes | Una línea con su propósito |
| Pendientes | No se dejan en el código. Se crea un *issue* |

JSDoc también ayuda al editor a sugerir y detectar errores, sin necesidad de TypeScript.

## 7. Clases

- Una clase por archivo, con el mismo tema en el nombre.
- Reciben sus dependencias en el constructor. No crean conexiones ni otros servicios.
- Orden interno: campos privados, constructor, métodos públicos y métodos privados.
- Métodos con verbo: `crear`, `asignar`, `resolver`.
- `composicion.js` es el único lugar donde se crean y conectan.

## 8. Reglas por capa

### 8.1 Rutas y controladores

- Una ruta es una línea: método, dirección, permisos, validación y controlador.
- El controlador lee la petición, llama **un** método de servicio y responde.
- No llevan `try` y `catch`: Express 5 envía los errores al intermediario final.

### 8.2 Servicios

- Lanzan las clases de error de `errores/`, con mensaje listo para la persona.
- Todo cambio en dos o más tablas va en `ejecutarTransaccion`.
- Reciben al `usuario` que realiza la acción.
- La fecha actual se recibe o se obtiene de una función sustituible en pruebas.

### 8.3 Repositorios

- Parámetros con `?` siempre. Está prohibido unir texto de la persona a una consulta.
- Los nombres de columna para ordenar salen de una lista permitida.
- Se nombran las columnas. No se usa `SELECT *`.
- SQL en mayúsculas para palabras reservadas, una cláusula por línea.
- No lanzan errores de negocio. Devuelven datos, `null` o cantidades.

### 8.4 Interfaz

- Componentes como funciones. No se usan clases de React.
- Una página pide datos con un gancho y los reparte a componentes.
- Solo `servicios/` llama a la API.
- Cada pantalla maneja cargando, vacío, error y datos.
- Formularios controlados con `useState`.
- `key` con el identificador del dato, nunca con la posición.
- Sin estilos en línea ni colores fijos: clases de Bootstrap y `tema.css`.
- Los textos de estados salen de `utilidades/textos.js`.

### 8.5 SQL

- Una migración aplicada no se modifica. Se crea otra.
- Las restricciones llevan nombre propio.
- Cada tabla empieza con un comentario de una línea.

## 9. Manejo de errores

```mermaid
flowchart LR
    A[Repositorio<br/>falla técnica] --> B[Servicio<br/>ErrorAplicacion]
    B --> C[Intermediario de errores<br/>JSON con código]
    C --> D[Servicio de API<br/>ErrorApi]
    D --> E[Página<br/>mensaje junto al campo o general]
```

| Regla | Detalle |
|---|---|
| Nunca callar un error | Un `catch` vacío está prohibido |
| Traducir duplicados | El código `ER_DUP_ENTRY` de MySQL se convierte en `ErrorConflicto` |
| Registrar lo inesperado | El servidor guarda fecha, `id_peticion`, ruta y traza |
| No revelar detalles | La persona ve un mensaje simple y el `id_peticion` |
| No registrar datos sensibles | Ni contraseñas, ni credenciales, ni documentos |

## 10. Validación en cliente y servidor

| | Cliente | Servidor |
|---|---|---|
| Propósito | Ayudar | Proteger |
| Cuándo | Al salir del campo y al enviar | Siempre, antes del servicio |
| Con qué | Funciones de `utilidades/validaciones.js` | Zod |
| ¿Se puede omitir? | Sí, alguien puede saltarla | Nunca |

Los dos lados usan los mismos límites y mensajes de la [tabla de validaciones](../02-requisitos/03-reglas-negocio-y-flujos.md#10-validaciones-de-datos).

## 11. Pruebas en el código

- Nombre con comportamiento: `suma las horas del día siguiente cuando no alcanza la jornada`.
- Estructura: preparar, actuar y comprobar.
- Una prueba no depende de otra ni de la hora real.
- Todo error corregido deja una prueba que lo habría detectado.

## 12. Trabajo con asistente de IA

| Sí | No |
|---|---|
| Pedir una historia o archivo a la vez | Pedir "haz todo el módulo" |
| Dar el documento de rol y el contrato | Suponer que conoce el proyecto |
| Leer y entender antes de aceptar | Aceptar lo que no se puede explicar |
| Pedir que explique cada parte | Agregar librerías que sugiera sin consultarlo |
| Ejecutar las pruebas | Confiar en que "debería funcionar" |
| Usar datos ficticios | Pegar contraseñas o datos personales |

**Regla del equipo:** quien envía el código responde por él y debe poder explicarlo.
