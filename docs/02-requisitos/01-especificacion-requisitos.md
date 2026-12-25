# Especificación de requisitos de software

> Setto · Estructura basada en IEEE 830

| Versión | Fecha | Autor | Cambio |
|---|---|---|---|
| 0.1 | 9 de diciembre de 2026 | Integrante 1 | Borrador a partir de la elicitación |
| 0.2 | 14 de diciembre de 2026 | Integrante 1 | Ajustes pedidos por la coordinadora de TI |
| 1.0 | 24 de diciembre de 2026 | Integrantes 1, 2 y 3 | Versión aprobada para desarrollo |

---

## 1. Introducción

### 1.1 Propósito

Definir qué debe hacer Setto y con qué calidad, para que el cliente lo apruebe y el equipo lo construya y lo pruebe sin interpretaciones distintas.

### 1.2 Alcance

Setto registra, prioriza, atiende y mide solicitudes de soporte, administra el inventario de equipos y ofrece artículos de autoayuda para Distribuidora Altavela S.A.S. Lo que queda por fuera está en el [documento maestro](../../README.md#32-fuera-del-alcance).

### 1.3 Convenciones

- **RF-nn**: requisito funcional. **RNF-nn**: requisito no funcional. **RN-nn**: regla de negocio, definida en [Reglas de negocio y flujos](03-reglas-negocio-y-flujos.md).
- El requisito RF-05, la historia HU-05 y el caso de uso CU-05 tratan la misma función. Comparten número para encontrarlos fácil.
- Prioridad: **Esencial** (sin ella no hay producto), **Importante** (se nota su ausencia) o **Deseable** (primera en salir si falta tiempo).

### 1.4 Referencias

[Elicitación](../01-negocio/02-elicitacion.md), [Historias de usuario](02-historias-usuario.md), [Diccionario de datos](../04-base-datos/02-diccionario-datos.md), [Contratos de API](../06-api/02-contratos-api.md) y [Pantallas](../05-interfaz/03-pantallas.md).

---

## 2. Descripción general

### 2.1 Perspectiva del producto

Producto nuevo e independiente que reemplaza el uso de WhatsApp, correo y hojas de cálculo para el soporte. Tiene tres partes: interfaz web responsiva (también empaquetada para Android), API REST y base de datos relacional. No depende de otros sistemas para operar.

### 2.2 Funciones del producto

```mermaid
mindmap
  root((Setto))
    Acceso y usuarios
      Registro con aprobación
      Sesión y contraseña
      Administración de usuarios
    Tickets
      Crear y clasificar
      Asignar y atender
      Comentar y adjuntar
      Resolver, calificar y reabrir
    Tiempos de atención
      Prioridad calculada
      Horas hábiles y pausas
      Semáforo
    Inventario
      Hoja de vida
      Movimientos
      Etiqueta QR
    Conocimiento
      Artículos
      Sugerencias
    Reportes
      Tablero
      Exportación CSV
    Configuración
      Catálogos y festivos
      Avisos internos
```

### 2.3 Características de los usuarios

| Usuario | Cantidad | Experiencia técnica | Frecuencia | Dispositivo principal |
|---|---:|---|---|---|
| Solicitante | 244 | Básica | 1 o 2 veces al mes | Computador o celular |
| Técnico | 5 | Alta | Todo el día | Computador y celular en sitio |
| Administrador | 1 | Alta | Diaria | Computador |

### 2.4 Restricciones

| N.º | Restricción |
|---:|---|
| 1 | Todo el código de aplicación es JavaScript (ES6+), sin TypeScript |
| 2 | La interfaz, los mensajes y los nombres del código están en español |
| 3 | La base de datos es MySQL 8.4 |
| 4 | El desarrollo termina el 14 de mayo de 2027 |
| 5 | El costo de infraestructura no supera $ 1.500.000 al año sin IVA |
| 6 | Se cumple la Ley 1581 de 2012 de protección de datos personales |
| 7 | No se usan servicios de pago adicionales al servidor, las copias y el dominio |

**Supuestos:** los usuarios tienen correo corporativo e internet; la coordinadora de TI revisa avances cada dos semanas; el inventario se entrega en un solo archivo CSV antes del 30 de abril de 2027.

### 2.5 Matriz de permisos

✔ permitido · ◐ permitido con condición · ✖ no permitido

| Acción | Solicitante | Técnico | Administrador |
|---|:---:|:---:|:---:|
| Crear un ticket propio | ✔ | ✔ | ✔ |
| Crear un ticket a nombre de otra persona | ✖ | ✔ | ✔ |
| Ver tickets | ◐ solo los propios | ✔ | ✔ |
| Tomar un ticket abierto | ✖ | ✔ | ✔ |
| Asignar o reasignar a otra persona | ✖ | ✖ | ✔ |
| Clasificar, cambiar estado y resolver | ✖ | ◐ si está asignado a él | ✔ |
| Cancelar un ticket | ◐ propio y abierto | ✖ | ◐ abierto o asignado |
| Comentar y adjuntar | ◐ en los propios | ✔ | ✔ |
| Escribir y leer comentarios internos | ✖ | ✔ | ✔ |
| Confirmar, calificar o reabrir | ◐ en los propios | ◐ en los propios | ◐ en los propios |
| Ver activos | ◐ los que tiene a cargo | ✔ | ✔ |
| Registrar, editar y mover activos | ✖ | ✔ | ✔ |
| Dar de baja un activo | ✖ | ✖ | ✔ |
| Leer artículos publicados | ✔ | ✔ | ✔ |
| Crear y editar artículos | ✖ | ✔ | ✔ |
| Ver tablero y reportes | ✖ | ✔ | ✔ |
| Exportar a CSV | ✖ | ✖ | ✔ |
| Consultar la lista de usuarios | ✖ | ◐ datos básicos | ✔ |
| Crear, editar, aprobar y desactivar usuarios | ✖ | ✖ | ✔ |
| Configurar catálogos, tiempos y festivos | ✖ | ✖ | ✔ |

"En los propios" significa tickets donde la persona es el solicitante. Los técnicos y administradores también pueden pedir soporte.

---

## 3. Requisitos funcionales

Cada requisito se describe como un caso de uso resumido. Los casos más importantes tienen plantilla extendida en [Casos de uso y actividades](../03-diseno/01-casos-uso-y-actividades.md).

### 3.1 Acceso y usuarios

#### RF-01 Iniciar y cerrar sesión

| Campo | Detalle |
|---|---|
| Actores | Solicitante, Técnico, Administrador |
| Prioridad | Esencial |
| Precondición | El usuario existe y está activo |
| Flujo principal | 1. Escribe correo y contraseña. 2. El sistema valida las credenciales. 3. Abre la pantalla de inicio de su rol. 4. Al elegir "Cerrar sesión", el sistema invalida la sesión |
| Alternos | Credenciales incorrectas: mensaje único sin indicar cuál dato falló. Cuenta pendiente o inactiva: mensaje específico, solo si la contraseña es correcta. Cinco fallos seguidos: bloqueo de 15 minutos |
| Postcondición | Sesión abierta por un máximo de 8 horas y último acceso registrado |
| Reglas | RN-03, RN-04 |

#### RF-02 Registrarse con correo corporativo

| Campo | Detalle |
|---|---|
| Actores | Visitante |
| Prioridad | Esencial |
| Precondición | Tiene correo `@altavela.com.co` |
| Flujo principal | 1. Completa nombres, apellidos, cédula, fecha de nacimiento, correo, teléfono, sede, área y contraseña. 2. Acepta la política de datos. 3. El sistema crea la cuenta en estado pendiente. 4. Informa que un administrador la aprobará |
| Alternos | Correo de otro dominio, correo o cédula ya registrados, menor de 18 años o política sin aceptar: no se crea la cuenta y se explica el motivo junto al campo |
| Postcondición | Cuenta pendiente con rol solicitante y aviso a los administradores |
| Reglas | RN-01, RN-02, RN-26 |

#### RF-03 Cambiar y restablecer contraseña

| Campo | Detalle |
|---|---|
| Actores | Todos. El restablecimiento lo hace el Administrador |
| Prioridad | Esencial |
| Precondición | Sesión iniciada |
| Flujo principal | 1. El usuario escribe la contraseña actual y la nueva dos veces. 2. El sistema la actualiza y cierra las demás sesiones |
| Alternos | Olvidó la contraseña: el administrador verifica identidad por teléfono y genera una temporal que se muestra una sola vez. Al entrar con ella, el sistema exige cambiarla |
| Postcondición | Contraseña nueva guardada como resumen criptográfico |
| Reglas | RN-02, RN-04 |

#### RF-04 Administrar usuarios

| Campo | Detalle |
|---|---|
| Actores | Administrador |
| Prioridad | Esencial |
| Precondición | Sesión de administrador |
| Flujo principal | 1. Filtra la lista por texto, rol, sede o estado. 2. Crea, edita, aprueba, activa o desactiva una cuenta. 3. Asigna el rol |
| Alternos | Intenta desactivarse o quitarse su propio rol, dejar el sistema sin administradores, o desactivar a alguien con equipos o tickets pendientes: el sistema lo impide y explica por qué |
| Postcondición | Cambio aplicado. Si se desactiva, sus sesiones se cierran |
| Reglas | RN-05, RN-06, RN-23 |

### 3.2 Tickets

#### RF-05 Crear un ticket

| Campo | Detalle |
|---|---|
| Actores | Solicitante, Técnico, Administrador |
| Prioridad | Esencial |
| Precondición | Sesión iniciada y al menos una categoría activa |
| Flujo principal | 1. Escribe el título. 2. Revisa artículos sugeridos. 3. Elige tipo y categoría. 4. Describe el problema. 5. Responde a cuántas personas afecta y si puede seguir trabajando. 6. Opcionalmente elige un equipo y adjunta archivos. 7. Envía. 8. El sistema calcula prioridad y fechas límite y muestra el código |
| Alternos | Un artículo resuelve el problema: sale sin crear ticket. El técnico elige a otra persona como solicitante. Falla un adjunto: el ticket se crea y se ofrece reintentar |
| Postcondición | Ticket en estado abierto, historial iniciado y administradores avisados |
| Reglas | RN-07, RN-08, RN-09, RN-18 |

#### RF-06 Consultar y filtrar tickets

| Campo | Detalle |
|---|---|
| Actores | Todos |
| Prioridad | Esencial |
| Precondición | Sesión iniciada |
| Flujo principal | 1. Abre la lista. 2. Busca por código o texto y filtra por estado, prioridad, categoría, técnico, sede o vencidos. 3. Abre un ticket |
| Alternos | Sin resultados: mensaje con opción de limpiar filtros |
| Postcondición | Ninguna, solo consulta |
| Reglas | RN-20 |

#### RF-07 Ver el detalle y la línea de tiempo

| Campo | Detalle |
|---|---|
| Actores | Todos |
| Prioridad | Esencial |
| Precondición | Tiene permiso sobre el ticket |
| Flujo principal | 1. Abre el ticket. 2. Ve datos, equipo, fechas, comentarios, adjuntos e historial en orden cronológico. 3. Ve solo las acciones que puede realizar |
| Alternos | Sin permiso o inexistente: pantalla "No encontramos este ticket" |
| Postcondición | Ninguna, solo consulta |
| Reglas | RN-19, RN-20 |

#### RF-08 Asignar o tomar un ticket

| Campo | Detalle |
|---|---|
| Actores | Administrador, Técnico |
| Prioridad | Esencial |
| Precondición | Ticket abierto, asignado, en proceso o en espera |
| Flujo principal | 1. El administrador ve a los técnicos ordenados por carga. 2. Elige uno. 3. El sistema asigna y avisa |
| Alternos | El técnico pulsa "Tomar ticket" en uno abierto y queda a su nombre. Si otro lo tomó antes, se informa y se actualiza la pantalla |
| Postcondición | Técnico registrado. Si estaba abierto, pasa a asignado |
| Reglas | RN-11, RN-12 |

#### RF-09 Atender y clasificar un ticket

| Campo | Detalle |
|---|---|
| Actores | Técnico asignado, Administrador |
| Prioridad | Esencial |
| Precondición | Ticket asignado |
| Flujo principal | 1. Pasa el ticket a en proceso. 2. Corrige categoría, impacto o urgencia si hace falta. 3. Lo pone en espera con un motivo cuando depende de otro. 4. Lo retoma |
| Alternos | Transición no permitida: el sistema la rechaza. Cancelación según las condiciones de la regla |
| Postcondición | Estado e historial actualizados. Fechas límite recalculadas si aplica |
| Reglas | RN-07, RN-08, RN-10, RN-11, RN-13, RN-28 |

#### RF-10 Comentar un ticket

| Campo | Detalle |
|---|---|
| Actores | Todos |
| Prioridad | Esencial |
| Precondición | Ticket no cerrado ni cancelado |
| Flujo principal | 1. Escribe el comentario. 2. El técnico puede marcarlo como interno. 3. El sistema lo publica y avisa a la otra parte |
| Alternos | Texto vacío o de más de 2.000 caracteres: no se guarda |
| Postcondición | Comentario visible en la línea de tiempo |
| Reglas | RN-13, RN-19, RN-29 |

#### RF-11 Adjuntar archivos

| Campo | Detalle |
|---|---|
| Actores | Todos |
| Prioridad | Importante |
| Precondición | Ticket no cerrado ni cancelado |
| Flujo principal | 1. Elige archivos o toma una foto. 2. El sistema valida tipo, tamaño y cantidad. 3. Los guarda y los muestra |
| Alternos | Archivo no permitido: se rechaza ese archivo y se explica el límite |
| Postcondición | Archivos descargables por quien puede ver el ticket |
| Reglas | RN-18, RN-20 |

#### RF-12 Resolver un ticket

| Campo | Detalle |
|---|---|
| Actores | Técnico asignado, Administrador |
| Prioridad | Esencial |
| Precondición | Ticket en proceso |
| Flujo principal | 1. Describe la solución. 2. Confirma. 3. El sistema marca la fecha de resolución y avisa al solicitante |
| Alternos | Solución de menos de 20 caracteres: no se permite |
| Postcondición | Ticket resuelto y cumplimiento del SLA definido |
| Reglas | RN-11, RN-14 |

#### RF-13 Confirmar, calificar o reabrir

| Campo | Detalle |
|---|---|
| Actores | Solicitante del ticket. El sistema, para el cierre automático |
| Prioridad | Esencial |
| Precondición | Ticket resuelto |
| Flujo principal | 1. Confirma que quedó resuelto. 2. Califica de 1 a 5. 3. El ticket se cierra |
| Alternos | No quedó resuelto: escribe el motivo y el ticket vuelve a en proceso. Sin respuesta en 3 días hábiles: cierre automático sin calificación |
| Postcondición | Ticket cerrado o reabierto y técnico avisado |
| Reglas | RN-15, RN-16, RN-17 |

#### RF-14 Controlar los tiempos de atención

| Campo | Detalle |
|---|---|
| Actores | Técnico, Administrador |
| Prioridad | Esencial |
| Precondición | Prioridades configuradas |
| Flujo principal | 1. El sistema muestra el tiempo restante y un semáforo en listas y detalle. 2. Ordena por fecha límite. 3. Pausa el reloj en espera y lo reanuda al volver |
| Alternos | El tiempo se agota: el ticket aparece como vencido y sube al inicio de la lista |
| Postcondición | Cumplimiento disponible para reportes |
| Reglas | RN-08, RN-09, RN-10, RN-27 |

### 3.3 Inventario

#### RF-15 Registrar y editar activos

| Campo | Detalle |
|---|---|
| Actores | Técnico, Administrador |
| Prioridad | Esencial |
| Precondición | Tipos de activo y sedes configurados |
| Flujo principal | 1. Completa código, tipo, marca, modelo, serial, sede, compra y garantía. 2. Guarda. 3. El sistema lo deja disponible y crea el primer movimiento |
| Alternos | Código o serial repetido, o garantía anterior a la compra: no se guarda |
| Postcondición | Activo disponible |
| Reglas | RN-06, RN-22 |

#### RF-16 Mover un activo

| Campo | Detalle |
|---|---|
| Actores | Técnico, Administrador. La baja es solo del Administrador |
| Prioridad | Esencial |
| Precondición | El activo no está dado de baja |
| Flujo principal | 1. Elige asignar, devolver, trasladar, enviar a reparación, retornar de reparación o dar de baja. 2. Completa los datos y la observación. 3. El sistema actualiza el activo y guarda el movimiento |
| Alternos | Movimiento no válido para el estado actual: no se ofrece ni se acepta |
| Postcondición | Estado, responsable o sede actualizados e historia completa |
| Reglas | RN-21 |

#### RF-17 Consultar la hoja de vida y la etiqueta QR

| Campo | Detalle |
|---|---|
| Actores | Técnico, Administrador, Solicitante con el activo a cargo |
| Prioridad | Importante |
| Precondición | El activo existe |
| Flujo principal | 1. Abre el activo desde la lista o al escanear su QR con la cámara del celular. 2. Ve datos, movimientos y tickets relacionados. 3. El técnico imprime la etiqueta |
| Alternos | Sin sesión: pide iniciarla y luego abre el activo |
| Postcondición | Ninguna, solo consulta |
| Reglas | RN-20, RN-21 |

#### RF-18 Consultar mis equipos

| Campo | Detalle |
|---|---|
| Actores | Todos |
| Prioridad | Importante |
| Precondición | Sesión iniciada |
| Flujo principal | 1. Abre "Mis equipos". 2. Ve lo que tiene a cargo. 3. Reporta un problema con el equipo ya elegido |
| Alternos | Sin equipos: mensaje informativo |
| Postcondición | Ninguna, solo consulta |
| Reglas | RN-20 |

### 3.4 Base de conocimiento

#### RF-19 Escribir y publicar artículos

| Campo | Detalle |
|---|---|
| Actores | Técnico, Administrador |
| Prioridad | Importante |
| Precondición | Categoría activa |
| Flujo principal | 1. Escribe título, categoría y contenido. 2. Guarda como borrador o publica. 3. Puede archivarlo |
| Alternos | Contenido de menos de 50 caracteres: no se guarda |
| Postcondición | Artículo visible según su estado |
| Reglas | RN-24 |

#### RF-20 Buscar artículos y recibir sugerencias

| Campo | Detalle |
|---|---|
| Actores | Todos |
| Prioridad | Deseable |
| Precondición | Hay artículos publicados |
| Flujo principal | 1. Busca por texto o categoría. 2. Lee el artículo. Al crear un ticket, el sistema sugiere hasta 3 artículos según el título |
| Alternos | Sin coincidencias: no se muestra el bloque de sugerencias |
| Postcondición | Aumenta el contador de visitas del artículo leído |
| Reglas | RN-24 |

### 3.5 Configuración, avisos y reportes

#### RF-21 Configurar catálogos y tiempos

| Campo | Detalle |
|---|---|
| Actores | Administrador |
| Prioridad | Esencial |
| Precondición | Sesión de administrador |
| Flujo principal | 1. Elige sedes, áreas, categorías, tipos de activo, prioridades o festivos. 2. Crea, edita, activa o desactiva registros |
| Alternos | Nombre repetido, o tiempo de respuesta mayor que el de solución: no se guarda |
| Postcondición | Cambio disponible para registros nuevos |
| Reglas | RN-25, RN-27 |

#### RF-22 Recibir avisos internos

| Campo | Detalle |
|---|---|
| Actores | Todos |
| Prioridad | Importante |
| Precondición | Sesión iniciada |
| Flujo principal | 1. La campana muestra cuántos avisos hay sin leer. 2. Al abrir uno, lleva al ticket y queda leído. 3. Se pueden marcar todos como leídos |
| Alternos | Sin avisos: mensaje informativo |
| Postcondición | Estado de lectura actualizado |
| Reglas | RN-29 |

#### RF-23 Consultar el tablero

| Campo | Detalle |
|---|---|
| Actores | Técnico, Administrador |
| Prioridad | Importante |
| Precondición | Sesión iniciada |
| Flujo principal | 1. Elige rango de fechas y sede. 2. Ve tickets por estado, vencidos, cumplimiento, tiempo promedio, satisfacción, categorías, carga por técnico y activos por estado |
| Alternos | Rango sin datos: indicadores en cero con mensaje. Fecha inicial posterior a la final: se pide corregir |
| Postcondición | Ninguna, solo consulta |
| Reglas | RN-20 |

#### RF-24 Exportar reportes

| Campo | Detalle |
|---|---|
| Actores | Administrador |
| Prioridad | Deseable |
| Precondición | Sesión de administrador |
| Flujo principal | 1. Aplica filtros. 2. Pulsa "Exportar CSV" de tickets o de activos. 3. Descarga el archivo, que abre bien en Excel con tildes |
| Alternos | Más de 5.000 filas: se pide reducir el rango |
| Postcondición | Archivo descargado |
| Reglas | RN-26 |

#### RF-25 Usar Setto desde el celular

| Campo | Detalle |
|---|---|
| Actores | Todos |
| Prioridad | Deseable |
| Precondición | Navegador móvil actual o Android 10 o superior |
| Flujo principal | 1. Abre la web o la aplicación instalada. 2. Usa las mismas funciones con navegación inferior. 3. Adjunta fotos desde la cámara |
| Alternos | Sin conexión: mensaje claro y botón para reintentar, sin perder lo escrito |
| Postcondición | Las mismas de la versión de escritorio |
| Reglas | Todas las que apliquen |

---

## 4. Requisitos no funcionales

| Código | Categoría | Requisito medible | Cómo se comprueba |
|---|---|---|---|
| RNF-01 | Rendimiento | El 95 % de las consultas de listas responde en 800 ms o menos con 25 usuarios a la vez y 10.000 tickets | autocannon |
| RNF-02 | Rendimiento | La primera pantalla se ve completa en 3 segundos o menos con una conexión de 10 Mbps | Herramientas del navegador |
| RNF-03 | Disponibilidad | 99 % mensual dentro del horario hábil | Registro de caídas |
| RNF-04 | Capacidad | 250 usuarios activos, 25 simultáneos y 420 activos, con espacio para crecer al doble en 3 años | Datos generados para la prueba |
| RNF-05 | Seguridad | Contraseñas guardadas con bcrypt y costo 10. Ninguna respuesta de la API incluye el resumen | Revisión y prueba automática |
| RNF-06 | Seguridad | Sesión máxima de 8 horas y bloqueo de 15 minutos tras 5 fallos | Prueba de integración |
| RNF-07 | Seguridad | El 100 % de los puntos de acceso privados verifica sesión y rol en el servidor | Pruebas por rol |
| RNF-08 | Seguridad | Todo el tráfico de producción usa HTTPS con TLS 1.2 o superior | Prueba posterior al despliegue |
| RNF-09 | Accesibilidad | Contraste mínimo de 4,5 a 1 en textos, uso completo con teclado y etiquetas en todos los campos (WCAG 2.1 nivel AA) | Lighthouse y revisión manual |
| RNF-10 | Usabilidad | Al menos 4 de 5 personas sin capacitación crean un ticket en 2 minutos o menos | Prueba con usuarios |
| RNF-11 | Compatibilidad | Funciona en las dos últimas versiones de Chrome, Edge y Firefox, en Android 10 o superior y desde 360 píxeles de ancho | Playwright y dispositivo real |
| RNF-12 | Continuidad | Pérdida máxima de 24 horas de datos y recuperación en 4 horas | Simulacro de restauración |
| RNF-13 | Mantenibilidad | Cobertura de pruebas de 70 % o más en servicios y cero errores de ESLint | GitHub Actions |
| RNF-14 | Legal | Autorización registrada con fecha para el 100 % de los usuarios activos que han ingresado | Consulta a la base de datos |
| RNF-15 | Trazabilidad | El 100 % de los cambios de estado y movimientos queda con autor y fecha | Prueba de integración |

---

## 5. Datos principales

| Entidad | Datos mínimos |
|---|---|
| Usuario | nombres, apellidos, documento, fecha de nacimiento, correo, teléfono, rol, área, sede, estado |
| Ticket | solicitante, técnico, tipo, categoría, prioridad, título, descripción, estado, fechas límite, solución, calificación |
| Activo | código, tipo, marca, modelo, serial, sede, responsable, estado, compra, garantía |
| Artículo | título, categoría, contenido, autor, estado |

El detalle completo está en el [Diccionario de datos](../04-base-datos/02-diccionario-datos.md).

## 6. Aprobación

| Nombre | Rol | Decisión | Fecha |
|---|---|---|---|
| Luisa Fernanda Cárdenas | Dueña del producto | Aprobado | 24 de diciembre de 2026 |
| Integrante 1 | Líder técnico | Aprobado | 24 de diciembre de 2026 |
