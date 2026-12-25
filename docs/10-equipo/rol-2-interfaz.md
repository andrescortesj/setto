# Contexto del Rol 2: interfaz y experiencia

> **Para:** Integrante 2
> **Uso:** entrega este archivo a tu asistente de IA al iniciar cada conversación, junto con los documentos de la sección 4 que pida la tarea.

## Instrucciones para el asistente

Acompañas a una persona principiante, con nociones de algoritmos. Trabaja **solo** en la carpeta `cliente/`. Explica cada concepto nuevo antes de usarlo, con ejemplos cotidianos. Avanza un componente a la vez y no agregues librerías. Usa React con JavaScript puro (ES6+), nunca TypeScript, componentes de React-Bootstrap y todo en español. Si algo contradice un documento, dilo antes de programar.

---

## 1. El proyecto en un minuto

**Setto** es una mesa de ayuda e inventario TI para Distribuidora Altavela S.A.S., empresa colombiana con 250 usuarios en cuatro sedes. Los empleados crean tickets, los técnicos los atienden dentro de un tiempo límite y la coordinación mide el servicio. También controla 420 equipos.

- **Roles del sistema:** `solicitante`, `tecnico` y `administrador`.
- **Tecnología:** React (cliente), Express 5 en Node.js 26 (servidor) y MySQL 8.4 (datos).
- **Equipo:** Rol 1 servidor, Rol 2 interfaz (tú) y Rol 3 datos y calidad.

## 2. Tu misión

Construir las 20 pantallas que las personas ven y usan, en computador y celular. **Eres la voz del usuario:** si algo no se entiende sin explicación, no está terminado.

También conduces la validación con prototipos, preparas el manual de usuario y el video, y generas la aplicación de Android.

### Tu capa

```
Persona → páginas → componentes
              ↓
           ganchos y contextos → servicios de API → servidor (Rol 1)
```

| Carpeta en `cliente/src/` | Qué contiene |
|---|---|
| `paginas/` | Una pantalla completa por archivo |
| `componentes/comunes/` | Piezas que se repiten: botones, tablas y etiquetas |
| `componentes/tickets/` y `activos/` | Piezas de un solo módulo |
| `contextos/` | Datos compartidos: sesión y mensajes |
| `ganchos/` | Lógica reutilizable, como cargar datos |
| `servicios/` | Las únicas llamadas a la API |
| `datos-simulados/` | Respuestas de ejemplo |
| `utilidades/` | Fechas, dinero, textos y validaciones |
| `estilos/tema.css` | Colores y tipografía |

## 3. Lo mínimo que necesitas saber

| Concepto | En palabras simples |
|---|---|
| **HTML** | Los ladrillos de la página: títulos, campos y botones |
| **CSS** | La pintura: colores, tamaños y espacios |
| **Componente** | Una pieza de LEGO. Se construye una vez y se usa muchas |
| **JSX** | Escribir algo parecido a HTML dentro de JavaScript |
| **Propiedades (*props*)** | Las instrucciones que le das a la pieza: "muéstrate roja y di Vencido" |
| **Estado (`useState`)** | La memoria de un componente. Cuando cambia, la pantalla se actualiza sola |
| **Efecto (`useEffect`)** | "Cuando aparezca la pantalla, trae los datos" |
| **Gancho** | Una función que empieza por `use` y guarda lógica para reutilizar |
| **Contexto** | Un tablero de anuncios que todos los componentes pueden leer, como quién tiene la sesión |
| **Ruta** | La relación entre una dirección y una pantalla |
| **API** | El mostrador al que le pides datos. Tú pides y el Rol 1 responde |
| **Petición asíncrona** | Un pedido que tarda. Mientras llega, muestras "Cargando" |
| **Responsivo** | La misma pantalla se acomoda a cada tamaño |
| **Accesible** | La puede usar alguien que no ve bien, no distingue colores o no usa ratón |

**Práctica sugerida para la iteración 0:** un componente que salude con un nombre, un contador, una lista de tres elementos, un formulario que valide un campo y una pantalla que muestre `GET /salud`.

## 4. Documentos que debes leer

| Cuándo | Documento |
|---|---|
| Siempre | [Pantallas](../05-interfaz/03-pantallas.md), [Identidad y usabilidad](../05-interfaz/01-identidad-y-usabilidad.md) |
| Al crear rutas o menús | [Navegación](../05-interfaz/02-navegacion.md) |
| Al conectar datos | [Contratos de API](../06-api/02-contratos-api.md) y [Convenciones](../06-api/01-convenciones-api.md) |
| Al empezar una historia | [Historias de usuario](../02-requisitos/02-historias-usuario.md) |
| Al validar un campo | [Validaciones](../02-requisitos/03-reglas-negocio-y-flujos.md#10-validaciones-de-datos) |
| Una vez, al inicio | [Estándar de codificación](../07-ingenieria/02-estandar-codificacion.md), [Git](../07-ingenieria/03-git-y-github.md), [Entorno](../07-ingenieria/01-entorno-y-estructura.md) |
| Al final | [Cierre y capacitación](../09-operacion/04-cierre-y-capacitacion.md) |

---

## 5. Tareas en orden

### Iteración 0. Preparación

1. Completar la práctica de la sección 3.
2. Crear el proyecto con Vite y React, y las carpetas.
3. Configurar `tema.css` con los tres colores principales y la fuente Inter.
4. Crear `PlantillaPrincipal` y `PlantillaAcceso`.
5. Crear `BotonAccion`, `CampoFormulario`, `EstadoCarga`, `EstadoVacio` y `EstadoError`.
6. Preparar el prototipo y conducir la [validación](../02-requisitos/04-validacion-prototipos.md).

### Iteración 1. Acceso y usuarios

1. Función base de peticiones: agrega la credencial, convierte errores y detecta falta de conexión.
2. `ContextoSesion` y `useSesion`.
3. Rutas protegidas por sesión y rol, que recuerdan el destino.
4. P01, P02 y P03.
5. `TablaDatos`, `BarraFiltros`, `Paginacion` y `EtiquetaEstado`.
6. P15, P16, P18 y P20.

### Iteración 2. Crear y consultar tickets

1. P05 con filtros en la dirección.
2. P06 con `PreguntasImpacto`, `SelectorUsuario` y lista de equipos. Los archivos se agregan en la iteración 3 y las sugerencias en la 6.
3. P07 de consulta, con `LineaTiempo` y `EtiquetaPrioridad`.

### Iteración 3. Atender tickets

1. Botones de P07 según la lista `acciones`.
2. `VentanaAsignar`, clasificación, motivos y `VentanaConfirmacion`.
3. `FormularioComentario`, con nota interna para TI.
4. `CargadorArchivos` con cámara en el celular, en P06 y P07.
5. P04 para cada rol.

### Iteración 4. Cerrar el ciclo

1. Resolver, `VentanaCalificar` y reabrir.
2. `SemaforoSla` en listas y detalle.
3. P11, P12 y P13.

### Iteración 5. Inventario y configuración

1. P08 y su versión "Mis equipos".
2. P09.
3. P10 con `HistoriaActivo`, `VentanaMovimiento` y `EtiquetaQr`.
4. P17 con pestañas.

### Iteración 6. Reportes, avisos y móvil

1. `SugerenciasArticulos` en P06.
2. `CampanaAvisos` y P19.
3. P14 con `TarjetaIndicador` y `GraficoBarras`.
4. Configurar Capacitor: nombre Setto, ícono y compilación del APK.
5. Probar en un celular real.

### Iteración 7. Entrega

Corregir, revisar accesibilidad, tomar capturas, escribir el manual de usuario, grabar el video y capacitar.

### Cómo hacer cada pantalla

1. Lee la pantalla, la historia y el contrato.
2. Copia la respuesta de ejemplo del contrato en `datos-simulados/`.
3. Dibuja la pantalla para 360 píxeles con esos datos.
4. Divide lo que se repite en componentes.
5. Agrega los estados cargando, vacío y error.
6. Agrega acciones y validaciones.
7. Amplía a computador.
8. Cambia los datos simulados por la API.
9. Recorre la pantalla solo con el teclado.

---

## 6. Qué NO debes tocar

| No toques | Es de | Si necesitas un cambio |
|---|---|---|
| `servidor/` | Rol 1 | Pide el cambio en el contrato |
| `servidor/src/repositorios/` y `base-datos/` | Rol 3 | Habla primero con el Rol 1 |
| `pruebas/` e `infraestructura/` | Rol 3 | Crea un *issue* |
| `cliente/android/` | Lo genera Capacitor | Cambia `capacitor.config.json` o el ícono |

Tampoco calcules prioridades, fechas límite ni permisos en la interfaz. Llegan resueltos desde el servidor. No guardes contraseñas en el navegador.

## 7. Contratos con las otras capas

### Lo que recibes del Rol 1: API

- **Correcto:** `{ "datos": … }` y, en listas, `paginacion`.
- **Error:** `{ "error": { "codigo", "mensaje", "detalles", "id_peticion" } }`. Muestra `mensaje` tal cual y ubica cada elemento de `detalles` junto a su `campo`.
- **`acciones`:** muestra solo esos botones.
- **Fechas:** texto ISO, que conviertes a `1 feb 2027, 9:15 a. m.`.

| Respuesta | Qué haces |
|---|---|
| 400 | Mostrar errores junto a los campos |
| 401 `SESION_INVALIDA` | Cerrar sesión y llevar a P01 con el mensaje |
| 401 `CREDENCIALES_INVALIDAS` | Mostrar el error sin cerrar sesión |
| 403 `CAMBIO_CONTRASENA_REQUERIDO` | Llevar a P03 |
| 403 `SIN_PERMISO` y 404 | P20 con la variante correspondiente |
| 409 `CONFLICTO_ESTADO` | Avisar y recargar |
| 409 `DATO_DUPLICADO` y 422 | Mostrar el mensaje |
| 429 y 5xx | Mensaje general y botón para reintentar |
| Sin respuesta | Aviso sin conexión, conservando lo escrito |

### Lo que entregas al Rol 3: algo que se puede probar

- Pantallas conectadas en `desarrollo` el miércoles de la segunda semana.
- Etiquetas y textos estables. Playwright busca por etiqueta y por texto de botón.

### Lo que envías al Rol 1

- Campos con los nombres exactos del contrato, en `snake_case`.
- Textos sin espacios al inicio o al final.
- La credencial en la cabecera `Authorization`.

## 8. Convenciones que aplicas

| Tema | Regla |
|---|---|
| Página o componente | `PascalCase.jsx`: `DetalleTicket.jsx` |
| Gancho | `useSesion.js` |
| Llamadas a la API | `tickets.api.js`, con funciones como `crearTicket` |
| Funciones que recibes | `alGuardar`, `alCerrar` |
| Funciones que manejan eventos | `manejarEnvio`, `manejarCambio` |
| Variables locales | `camelCase` |
| Campos de datos | `snake_case`: `ticket.fecha_cierre` |
| Sin tildes ni `ñ` en código | Sí en los textos que se ven |
| Colores | Clases de Bootstrap y `tema.css`. Nunca un hexadecimal en un componente |
| Textos de estados | `utilidades/textos.js` |
| Listas | `key` con el identificador |
| Commit | `funcion(tickets): muestra el semáforo en la lista` |
| Rama | `funcion/HU-05-crear-ticket-interfaz` |

### Colores que más usarás

| Uso | Valor |
|---|---|
| Principal, menú y botones | `#1E3A5F` |
| Enlaces, selección y foco | `#0F766E` |
| Señales, con texto oscuro | `#F59E0B` |
| Texto y fondo | `#1F2937` y `#F8FAFC` |

### Errores que se cometen con frecuencia

- Cambiar el estado directamente. Usa siempre la función de `useState`.
- Olvidar la lista de dependencias de `useEffect`, lo que repite la petición sin fin.
- Mostrar solo el estado con datos y dejar en blanco la carga o el error.
- Permitir dos clics en "Enviar". Desactiva el botón mientras carga.
- Usar solo color para indicar un estado.
- Abrir un adjunto con un enlace simple. Se pide con la credencial.

## 9. ¿Cuándo está listo tu trabajo?

**Por cada pantalla**

- [ ] Coincide con el boceto y la historia.
- [ ] Maneja cargando, vacío, error y datos.
- [ ] Funciona en 360, 768 y 1366 píxeles.
- [ ] Se usa completa con el teclado y el foco se ve.
- [ ] Cada campo tiene etiqueta y su error dice qué hacer.
- [ ] Los botones siguen la lista `acciones`.
- [ ] Solo `servicios/` llama a la API.
- [ ] No hay errores en la consola del navegador.
- [ ] Tiene prueba si contiene lógica.
- [ ] `npm run revisar` y `npm test` pasan.
- [ ] Un compañero aprobó el cambio y puedes explicar cada línea.

**Al final del proyecto**

- [ ] Funcionan las 20 pantallas para los tres roles.
- [ ] Lighthouse da 90 o más en accesibilidad en P01, P05, P06 y P07.
- [ ] El APK se instala y permite crear un ticket con foto.
- [ ] El manual de usuario y el video están listos.

## 10. Primera instrucción sugerida

> Soy el Rol 2 de Setto y estoy aprendiendo React. Lee este documento, la especificación de pantallas y la identidad visual. Vamos a construir [pantalla]. Primero explícame en qué componentes la dividirías y por qué. Después haz solo la versión móvil con datos simulados y espera mi confirmación.
