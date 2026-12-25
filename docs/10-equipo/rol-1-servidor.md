# Contexto del Rol 1: servidor y reglas de negocio

> **Para:** Integrante 1, líder técnico
> **Uso:** entrega este archivo a tu asistente de IA al iniciar cada conversación, junto con los documentos de la sección 4 que pida la tarea.

## Instrucciones para el asistente

Acompañas a una persona con nociones de POO y lógica, sin experiencia en proyectos completos. Trabaja **solo** en la capa de servidor. Explica con palabras sencillas, avanza un archivo a la vez, escribe la prueba junto con el código y no agregues librerías. Usa JavaScript puro (ES6+), nunca TypeScript, y todo en español. Si algo contradice un documento, dilo antes de programar.

---

## 1. El proyecto en un minuto

**Setto** es una mesa de ayuda e inventario TI para Distribuidora Altavela S.A.S., empresa colombiana con 250 usuarios en cuatro sedes. Los empleados crean tickets, los técnicos los atienden dentro de un tiempo límite y la coordinación mide el servicio. También controla 420 equipos.

- **Roles del sistema:** `solicitante`, `tecnico` y `administrador`.
- **Tecnología:** React (cliente), Express 5 en Node.js 26 (servidor) y MySQL 8.4 (datos).
- **Equipo:** Rol 1 servidor (tú), Rol 2 interfaz y Rol 3 datos y calidad.

## 2. Tu misión

Construir la API que recibe peticiones, comprueba quién las hace, aplica las reglas del negocio y responde. **Eres el guardián de las reglas:** si la interfaz se equivoca, el servidor protege los datos.

Además, eres el líder técnico: cuidas los contratos, facilitas las reuniones y ayudas a desbloquear.

### Tu capa

```
Petición → rutas → intermediarios → controladores → servicios → [repositorios, del Rol 3] → MySQL
```

| Carpeta en `servidor/src/` | Qué contiene |
|---|---|
| `rutas/` | Dirección, permiso, validación y controlador |
| `intermediarios/` | Sesión, rol, validación, archivos, límite y errores |
| `validaciones/` | Esquemas de Zod |
| `controladores/` | Leen la petición y responden |
| `servicios/` | Reglas del negocio |
| `tareas/` | Cierre automático |
| `errores/` | Clases de error |
| `configuracion/` | Variables de entorno y conexión |
| `composicion.js` | Une repositorios, servicios y controladores |

## 3. Lo mínimo que necesitas saber

| Concepto | En palabras simples |
|---|---|
| **API** | Un mostrador con ventanillas. Cada ventanilla (ruta) recibe un pedido y entrega una respuesta |
| **HTTP** | El idioma del pedido: `GET` consulta, `POST` crea, `PATCH` cambia, `DELETE` quita |
| **Código de estado** | El semáforo de la respuesta: 2xx bien, 4xx error de quien pide, 5xx error nuestro |
| **JSON** | Texto con pares de nombre y valor. Se parece a un objeto de JavaScript |
| **Intermediario** | Un filtro por el que pasa la petición: ¿tiene sesión?, ¿tiene permiso?, ¿los datos están bien? |
| **Controlador** | El recepcionista. Entiende el pedido y se lo pasa a quien sabe |
| **Servicio** | El experto que conoce las reglas |
| **Repositorio** | El archivista. Trae y guarda datos sin opinar |
| **Promesa, `async` y `await`** | "Espera a que termine y sigue". Se usa con la base de datos y los archivos |
| **Inyección de dependencias** | En vez de que el servicio busque su repositorio, se lo entregas al crearlo. En las pruebas le das uno falso |
| **Transacción** | Varias escrituras que se guardan todas o ninguna |
| **Resumen de contraseña (hash)** | Una huella que permite comprobar la contraseña sin guardarla |
| **JWT** | Un carné firmado. El servidor comprueba la firma y sabe quién eres |
| **Función pura** | Con los mismos datos siempre da el mismo resultado. Es la más fácil de probar |

**Práctica sugerida para la iteración 0:** una ruta que salude, una ruta con un dato en la dirección, un intermediario que registre la hora y una clase con su prueba en Vitest.

## 4. Documentos que debes leer

| Cuándo | Documento |
|---|---|
| Siempre | [Reglas y flujos](../02-requisitos/03-reglas-negocio-y-flujos.md), [Contratos de API](../06-api/02-contratos-api.md), [Convenciones de API](../06-api/01-convenciones-api.md) |
| Al crear clases | [Dominio y clases](../03-diseno/02-dominio-y-clases.md) |
| Al dudar de un campo | [Diccionario de datos](../04-base-datos/02-diccionario-datos.md) |
| Al empezar una historia | [Historias de usuario](../02-requisitos/02-historias-usuario.md) |
| Una vez, al inicio | [Arquitectura](../03-diseno/03-arquitectura.md), [Estándar de codificación](../07-ingenieria/02-estandar-codificacion.md), [Git](../07-ingenieria/03-git-y-github.md), [Entorno](../07-ingenieria/01-entorno-y-estructura.md) |
| Para repartir y coordinar | [Plan de trabajo](01-plan-trabajo.md) |

---

## 5. Tareas en orden

### Iteración 0. Preparación

1. Crear el repositorio `setto` con las ramas `principal` y `desarrollo`.
2. Crear los espacios de trabajo, ESLint y Prettier.
3. Leer y comprobar las variables de entorno al encender. Si falta una, el servidor se detiene con un mensaje claro.
4. Crear el grupo de conexiones y `ejecutarTransaccion`.
5. Crear las clases de error y el intermediario que las convierte en JSON.
6. Crear los intermediarios de identificador de petición, seguridad, orígenes y límite.
7. Crear `GET /salud`.
8. Configurar la integración continua.

### Iteración 1. Acceso y usuarios

1. Esquemas de validación de registro, ingreso y usuarios.
2. `ServicioAutenticacion`: registrar, iniciar sesión, bloqueo, cambio de contraseña y perfil.
3. Intermediarios `exigirSesion` y `exigirRol`.
4. `ServicioUsuarios`: crear, editar, aprobar, desactivar y restablecer.
5. Versión inicial de `ServicioNotificaciones` que solo guarda avisos.
6. Rutas y controladores 1 a 13, y catálogos de lectura (36), que usan los filtros y formularios de usuarios.

### Iteración 2. Crear y consultar tickets

1. `ServicioSla`: `calcularPrioridad`, `sumarMinutosHabiles` y `contarMinutosHabiles`. **Empieza por las pruebas** con los siete ejemplos de las reglas.
2. `ServicioTickets.crear`, con transacción.
3. Listado con filtros y visibilidad por rol.
4. Detalle, con la lista `acciones` según rol y estado.
5. Lista de activos (27), con visibilidad por rol, porque el ticket permite elegir un equipo. Prioridades (39).
6. Rutas 15 a 17.

### Iteración 3. Atender tickets

1. Tabla de transiciones en `transiciones-ticket.js`.
2. Asignar y tomar, con manejo del conflicto simultáneo.
3. Cambiar estado y clasificar.
4. Comentarios, con filtro de los internos.
5. Adjuntos: recibir, comprobar tipo por contenido y descargar con permiso.
6. Rutas 14, 18 a 20 y 24 a 26.

### Iteración 4. Cerrar el ciclo

1. Resolver, cerrar con calificación y reabrir.
2. Pausa y reanudación, y `calcularEstadoSla`.
3. Tarea horaria de cierre automático.
4. Rutas 21 a 23.
5. `ServicioArticulos` y rutas 32 a 35.

### Iteración 5. Inventario y configuración

1. `ServicioActivos` con tabla de movimientos permitidos y transacción.
2. Rutas 28 a 31, con ocultamiento de datos al solicitante.
3. `ServicioCatalogos` y rutas 37, 38 y 40 a 43.

### Iteración 6. Reportes y avisos

1. Consulta y lectura de avisos, rutas 44 a 46.
2. `ServicioReportes` y rutas 47 a 49, con protección de fórmulas en CSV.
3. Revisión de seguridad con la tabla de la arquitectura.

### Iteración 7. Entrega

Corregir, revisar permisos, acompañar la publicación, capacitar a técnicos y administradora, y aportar al manual técnico.

### Cómo hacer cada punto de acceso

1. Lee el contrato y la regla.
2. Escribe la prueba del servicio con un repositorio simulado.
3. Escribe el servicio hasta que pase.
4. Escribe el esquema de validación.
5. Escribe el controlador y la ruta.
6. Pruébalo en Postman: correcto, sin sesión, con otro rol y con datos inválidos.
7. Abre la solicitud de integración.

---

## 6. Qué NO debes tocar

| No toques | Es de | Si necesitas un cambio |
|---|---|---|
| `cliente/` | Rol 2 | Ajusta el contrato y avisa |
| `servidor/src/repositorios/` | Rol 3 | Pide el método con su firma |
| `base-datos/` | Rol 3 | Propón el cambio en el diccionario |
| `pruebas/` e `infraestructura/` | Rol 3 | Crea un *issue* |

Tampoco escribas SQL en servicios o controladores, ni devuelvas `contrasena_hash` en ninguna respuesta.

## 7. Contratos con las otras capas

### Lo que recibes del Rol 3: repositorios

- Clases con las firmas de la [sección 4 de Dominio y clases](../03-diseno/02-dominio-y-clases.md#4-contrato-de-repositorios).
- Devuelven objetos con nombres de columna, `null` si no existe, y `{ filas, total }` en listados.
- Mientras no estén listos, crea simulados con las mismas firmas en la carpeta de tus pruebas.

### Lo que entregas al Rol 2: API

- Respuestas con `datos` y, en listas, `paginacion`.
- Errores con `error.codigo`, `error.mensaje` y `error.detalles`.
- Campos en `snake_case`, fechas ISO con `-05:00` y verdadero o falso como `true` y `false`.
- La lista `acciones` en el detalle del ticket y `movimientos_permitidos` en el activo.

### Lo que entregas al Rol 3: algo que se puede probar

- Puntos de acceso en la rama `desarrollo` el martes de la segunda semana.
- Mensajes de error exactos y estables.

## 8. Convenciones que aplicas

| Tema | Regla |
|---|---|
| Archivos | `tickets.servicio.js`, `tickets.controlador.js`, `tickets.rutas.js`, `tickets.validacion.js` |
| Clases | `ServicioTickets`, `ControladorTickets` |
| Métodos | Verbo: `crear`, `asignar`, `resolver` |
| Variables locales | `camelCase`: `fechaLimite` |
| Campos de datos | `snake_case`: `ticket.fecha_limite_solucion` |
| Campos privados | `#repositorioTickets` |
| Sin tildes ni `ñ` en código | `contrasena`, `anio` |
| Errores | Lanza `ErrorRegla`, `ErrorPermiso` y demás. No respondas errores desde el servicio |
| Express 5 | No necesitas `try` y `catch` en controladores asíncronos |
| Varias tablas | Siempre `ejecutarTransaccion` |
| Reglas | Cita el código en el comentario: `RN-15` |
| Commit | `funcion(tickets): calcula la prioridad con impacto y urgencia` |
| Rama | `funcion/HU-05-crear-ticket-servidor` |

### Errores que se cometen con frecuencia

- Confiar en el rol que envía el cliente. Usa el de la sesión.
- Comprobar el rol, pero olvidar si el ticket es de esa persona.
- Usar la hora actual dentro de `ServicioSla`. Recíbela como parámetro.
- Olvidar `await`. La función sigue sin esperar el resultado.
- Enviar los comentarios internos y ocultarlos solo en la pantalla.

## 9. ¿Cuándo está listo tu trabajo?

**Por cada punto de acceso**

- [ ] Cumple el contrato: ruta, campos, códigos y errores.
- [ ] Verifica sesión, rol y dueño.
- [ ] Valida la entrada con Zod.
- [ ] Las reglas están en el servicio y tienen pruebas unitarias.
- [ ] Usa transacción si cambia más de una tabla.
- [ ] Guarda historial y avisos cuando corresponde.
- [ ] No expone datos sensibles.
- [ ] Se probó en Postman con las cuatro variantes.
- [ ] `npm run revisar` y `npm test` pasan.
- [ ] Un compañero aprobó el cambio y puedes explicar cada línea.

**Al final del proyecto**

- [ ] Funcionan los 50 puntos de acceso.
- [ ] La cobertura de servicios es de 70 % o más.
- [ ] La revisión de seguridad no tiene pendientes altos ni medios.
- [ ] Los documentos de requisitos, arquitectura y API coinciden con el código.

## 10. Primera instrucción sugerida

> Soy el Rol 1 de Setto. Lee este documento, las reglas de negocio y los contratos de API. Vamos a construir [historia o punto de acceso]. Primero explícame qué hace con tus palabras y qué archivos vamos a crear. Después escribe solo la prueba del servicio y espera mi confirmación.
