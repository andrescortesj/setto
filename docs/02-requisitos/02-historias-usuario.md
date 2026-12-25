# Historias de usuario

> Setto · Versión 1.0 · 24 de diciembre de 2026

## 1. Cómo leerlas

- El `número_priorizado` va de 1 (primero) a 25 (último). La historia HU-05 tiene prioridad 5.
- La iteración es la fecha prevista. HU-19 se construye antes que HU-15 porque su tamaño completa la iteración 4.
- `puntos_estimados_esfuerzo` usa la serie 1, 2, 3, 5 y 8.
- Las reglas `RN` están en [Reglas de negocio y flujos](03-reglas-negocio-y-flujos.md).

## 2. Resumen

| N.º | Historia | Usuario | Puntos | Iteración |
|---:|---|---|---:|---:|
| 1 | HU-01 Iniciar y cerrar sesión | Todos | 5 | 1 |
| 2 | HU-02 Registrarme con mi correo corporativo | Solicitante | 5 | 1 |
| 3 | HU-03 Cambiar y restablecer contraseña | Todos | 3 | 1 |
| 4 | HU-04 Administrar usuarios | Administrador | 5 | 1 |
| 5 | HU-05 Crear un ticket | Solicitante | 8 | 2 |
| 6 | HU-06 Consultar y filtrar tickets | Todos | 5 | 2 |
| 7 | HU-07 Ver el detalle y la línea de tiempo | Todos | 5 | 2 |
| 8 | HU-08 Asignar o tomar un ticket | Administrador y técnico | 5 | 3 |
| 9 | HU-09 Atender y clasificar un ticket | Técnico | 5 | 3 |
| 10 | HU-10 Comentar un ticket | Todos | 3 | 3 |
| 11 | HU-11 Adjuntar archivos | Todos | 5 | 3 |
| 12 | HU-12 Resolver un ticket | Técnico | 3 | 4 |
| 13 | HU-13 Confirmar, calificar o reabrir | Solicitante | 5 | 4 |
| 14 | HU-14 Controlar los tiempos de atención | Técnico y administrador | 8 | 4 |
| 15 | HU-15 Registrar y editar activos | Técnico | 5 | 5 |
| 16 | HU-16 Mover un activo | Técnico | 5 | 5 |
| 17 | HU-17 Ver la hoja de vida y la etiqueta QR | Técnico | 3 | 5 |
| 18 | HU-18 Consultar mis equipos | Solicitante | 2 | 5 |
| 19 | HU-19 Escribir y publicar artículos | Técnico | 3 | 4 |
| 20 | HU-20 Buscar artículos y recibir sugerencias | Solicitante | 3 | 6 |
| 21 | HU-21 Configurar catálogos y tiempos | Administrador | 5 | 5 |
| 22 | HU-22 Recibir avisos internos | Todos | 5 | 6 |
| 23 | HU-23 Consultar el tablero | Administrador | 5 | 6 |
| 24 | HU-24 Exportar reportes | Administrador | 3 | 6 |
| 25 | HU-25 Usar Setto desde el celular | Todos | 3 | 6 |
| | **Total** | | **112** | |

---

## 3. Acceso y usuarios

### HU-01

| Campo | Contenido |
|---|---|
| `número_priorizado` | 1 |
| `nombre_historia` | Iniciar y cerrar sesión |
| `usuario` | Solicitante, técnico y administrador |
| `puntos_estimados_esfuerzo` | 5 |
| `descripción_HU` | Como empleado con cuenta, quiero entrar con mi correo y contraseña para ver solo lo que me corresponde |
| `observaciones` | Aplica RN-03 y RN-04. Es la base de todas las demás historias |
| `criterios_aceptación` | 1. Dado un usuario activo, cuando escribe datos correctos, entonces ve el inicio de su rol. 2. Dado un dato incorrecto, entonces ve "Correo o contraseña incorrectos" sin saber cuál falló. 3. Dado el quinto fallo seguido, entonces el ingreso se bloquea 15 minutos. 4. Dada una cuenta pendiente, entonces ve que falta la aprobación. 5. Cuando cierra sesión, entonces volver atrás en el navegador no muestra información |

### HU-02

| Campo | Contenido |
|---|---|
| `número_priorizado` | 2 |
| `nombre_historia` | Registrarme con mi correo corporativo |
| `usuario` | Solicitante |
| `puntos_estimados_esfuerzo` | 5 |
| `descripción_HU` | Como empleado sin cuenta, quiero registrarme con mi correo corporativo para poder pedir soporte |
| `observaciones` | Aplica RN-01, RN-02 y RN-26. La cédula y la fecha de nacimiento sirven para verificar la identidad por teléfono |
| `criterios_aceptación` | 1. Dado un correo `@altavela.com.co` y datos válidos, entonces la cuenta queda pendiente y se informa el paso siguiente. 2. Dado un correo de otro dominio, entonces se rechaza con un mensaje junto al campo. 3. Dado un correo o cédula ya registrados, entonces se informa sin perder lo escrito. 4. Si no acepta la política de datos, entonces no se crea la cuenta. 5. Queda guardado un aviso para los administradores, visible en la campana desde HU-22 |

### HU-03

| Campo | Contenido |
|---|---|
| `número_priorizado` | 3 |
| `nombre_historia` | Cambiar y restablecer contraseña |
| `usuario` | Solicitante, técnico y administrador |
| `puntos_estimados_esfuerzo` | 3 |
| `descripción_HU` | Como usuario, quiero cambiar mi contraseña, o que el administrador la restablezca si la olvidé, para recuperar el acceso de forma segura |
| `observaciones` | Aplica RN-02 y RN-04. No se envían correos |
| `criterios_aceptación` | 1. Dada la contraseña actual correcta y una nueva válida, entonces se actualiza y las demás sesiones se cierran. 2. Dada una nueva igual a la actual, entonces se rechaza. 3. Cuando el administrador restablece, entonces la temporal se muestra una sola vez. 4. Dado un ingreso con contraseña temporal, entonces solo se puede abrir la pantalla de cambio |

### HU-04

| Campo | Contenido |
|---|---|
| `número_priorizado` | 4 |
| `nombre_historia` | Administrar usuarios |
| `usuario` | Administrador |
| `puntos_estimados_esfuerzo` | 5 |
| `descripción_HU` | Como administrador, quiero aprobar, crear, editar y desactivar usuarios para controlar quién entra y con qué permisos |
| `observaciones` | Aplica RN-05, RN-06 y RN-23 |
| `criterios_aceptación` | 1. Puede buscar por nombre o correo y filtrar por rol, sede y estado. 2. Al aprobar una cuenta pendiente, esa persona ya puede entrar. 3. No puede desactivarse ni cambiar su propio rol. 4. Dado un usuario con equipos a cargo, entonces no se desactiva y se indica cuántos tiene. 5. Al desactivar, las sesiones de esa persona se cierran |

## 4. Tickets

### HU-05

| Campo | Contenido |
|---|---|
| `número_priorizado` | 5 |
| `nombre_historia` | Crear un ticket |
| `usuario` | Solicitante. También técnico y administrador, a nombre de otra persona |
| `puntos_estimados_esfuerzo` | 8 |
| `descripción_HU` | Como solicitante, quiero reportar un problema respondiendo preguntas simples para que lo atiendan según su importancia real |
| `observaciones` | Aplica RN-07, RN-08 y RN-09. Los adjuntos se completan en HU-11 y las sugerencias en HU-20 |
| `criterios_aceptación` | 1. Dados datos válidos, entonces se crea en estado abierto y se muestra su código `TK-000000`. 2. La prioridad corresponde a la matriz de impacto y urgencia. 3. Las fechas límite respetan horario hábil y festivos. 4. Dado un campo inválido, entonces se señala sin borrar lo demás. 5. Dado un técnico, entonces puede elegir al solicitante. 6. Queda guardado un aviso para los administradores, visible en la campana desde HU-22 |

### HU-06

| Campo | Contenido |
|---|---|
| `número_priorizado` | 6 |
| `nombre_historia` | Consultar y filtrar tickets |
| `usuario` | Solicitante, técnico y administrador |
| `puntos_estimados_esfuerzo` | 5 |
| `descripción_HU` | Como usuario, quiero buscar y filtrar tickets para encontrar rápido el que necesito |
| `observaciones` | Aplica RN-20 |
| `criterios_aceptación` | 1. El solicitante ve solo los suyos. 2. Se puede filtrar por estado, prioridad, categoría, técnico, sede y vencidos, y combinar filtros. 3. Se puede buscar por código o por palabras del título. 4. La lista muestra 20 por página y el total. 5. Sin resultados, se ofrece limpiar los filtros |

### HU-07

| Campo | Contenido |
|---|---|
| `número_priorizado` | 7 |
| `nombre_historia` | Ver el detalle y la línea de tiempo |
| `usuario` | Solicitante, técnico y administrador |
| `puntos_estimados_esfuerzo` | 5 |
| `descripción_HU` | Como usuario, quiero ver todo lo ocurrido en un ticket para saber en qué va sin preguntar |
| `observaciones` | Aplica RN-19 y RN-20 |
| `criterios_aceptación` | 1. Muestra datos, estado, fechas límite, técnico, equipo e historial en orden cronológico. 2. Solo aparecen las acciones permitidas para el rol y el estado. 3. El solicitante nunca recibe comentarios internos. 4. Dado un ticket ajeno, entonces ve "No encontramos este ticket" |

### HU-08

| Campo | Contenido |
|---|---|
| `número_priorizado` | 8 |
| `nombre_historia` | Asignar o tomar un ticket |
| `usuario` | Administrador y técnico |
| `puntos_estimados_esfuerzo` | 5 |
| `descripción_HU` | Como administrador, quiero asignar tickets según la carga de cada técnico para repartir el trabajo con justicia |
| `observaciones` | Aplica RN-11 y RN-12. El técnico puede tomar tickets abiertos |
| `criterios_aceptación` | 1. La lista de técnicos aparece ordenada por carga, con el primero sugerido. 2. Al asignar uno abierto, pasa a asignado. 3. Al reasignar, se conserva el estado. 4. Dados dos técnicos que toman el mismo ticket a la vez, entonces solo uno lo obtiene y el otro recibe un mensaje claro. 5. Queda en el historial |

### HU-09

| Campo | Contenido |
|---|---|
| `número_priorizado` | 9 |
| `nombre_historia` | Atender y clasificar un ticket |
| `usuario` | Técnico y administrador |
| `puntos_estimados_esfuerzo` | 5 |
| `descripción_HU` | Como técnico, quiero cambiar el estado y corregir la clasificación para reflejar lo que ocurre de verdad |
| `observaciones` | Aplica RN-10, RN-11, RN-13 y RN-28 |
| `criterios_aceptación` | 1. Solo se ofrecen los estados válidos. 2. Poner en espera exige un motivo. 3. Al cambiar impacto o urgencia se recalculan prioridad y fechas. 4. Un técnico no puede cambiar tickets de otro. 5. Una transición inválida enviada directamente a la API se rechaza |

### HU-10

| Campo | Contenido |
|---|---|
| `número_priorizado` | 10 |
| `nombre_historia` | Comentar un ticket |
| `usuario` | Solicitante, técnico y administrador |
| `puntos_estimados_esfuerzo` | 3 |
| `descripción_HU` | Como participante de un ticket, quiero comentar para aclarar dudas sin usar otro canal |
| `observaciones` | Aplica RN-13 y RN-19 |
| `criterios_aceptación` | 1. El comentario aparece sin recargar la página. 2. El técnico puede marcarlo como interno y se ve con un estilo distinto. 3. No se aceptan comentarios vacíos ni de más de 2.000 caracteres. 4. En un ticket cerrado o cancelado no se puede comentar |

### HU-11

| Campo | Contenido |
|---|---|
| `número_priorizado` | 11 |
| `nombre_historia` | Adjuntar archivos |
| `usuario` | Solicitante, técnico y administrador |
| `puntos_estimados_esfuerzo` | 5 |
| `descripción_HU` | Como solicitante, quiero adjuntar una foto o un PDF para explicar mejor el problema |
| `observaciones` | Aplica RN-18 |
| `criterios_aceptación` | 1. Acepta JPG, PNG y PDF de hasta 5 MB. 2. Rechaza el sexto archivo del ticket. 3. Rechaza un archivo con extensión permitida y contenido distinto. 4. Solo descarga quien puede ver el ticket. 5. En el celular se puede usar la cámara |

### HU-12

| Campo | Contenido |
|---|---|
| `número_priorizado` | 12 |
| `nombre_historia` | Resolver un ticket |
| `usuario` | Técnico y administrador |
| `puntos_estimados_esfuerzo` | 3 |
| `descripción_HU` | Como técnico, quiero registrar la solución para que el solicitante confirme y quede como referencia |
| `observaciones` | Aplica RN-14 |
| `criterios_aceptación` | 1. Exige una solución de al menos 20 caracteres. 2. El ticket pasa a resuelto y guarda la fecha. 3. El solicitante ve la solución y las opciones para confirmar o reabrir. 4. No se puede resolver desde en espera sin retomarlo |

### HU-13

| Campo | Contenido |
|---|---|
| `número_priorizado` | 13 |
| `nombre_historia` | Confirmar, calificar o reabrir |
| `usuario` | Solicitante |
| `puntos_estimados_esfuerzo` | 5 |
| `descripción_HU` | Como solicitante, quiero confirmar si quedó resuelto y calificar para que la atención mejore |
| `observaciones` | Aplica RN-15, RN-16 y RN-17 |
| `criterios_aceptación` | 1. Con calificación de 1 a 5, el ticket se cierra. 2. Con 1 o 2, el comentario es obligatorio. 3. Al reabrir con motivo, vuelve a en proceso y suma una reapertura. 4. Pasados 3 días hábiles, ya no se puede reabrir. 5. Sin respuesta en ese plazo, se cierra solo |

### HU-14

| Campo | Contenido |
|---|---|
| `número_priorizado` | 14 |
| `nombre_historia` | Controlar los tiempos de atención |
| `usuario` | Técnico y administrador |
| `puntos_estimados_esfuerzo` | 8 |
| `descripción_HU` | Como técnico, quiero ver cuánto tiempo queda para atender primero lo que está por vencer |
| `observaciones` | Aplica RN-08 a RN-10. El cálculo de fechas se construye en HU-05. Aquí se agregan semáforo, pausas y orden |
| `criterios_aceptación` | 1. El semáforo muestra texto, color e ícono. 2. Con 25 % o menos del tiempo, aparece "Por vencer". 3. En espera, el tiempo no corre. 4. Al retomar, la fecha límite se corre lo que duró la pausa hábil. 5. La lista del técnico se ordena por fecha límite y pone primero los vencidos |

## 5. Inventario

### HU-15

| Campo | Contenido |
|---|---|
| `número_priorizado` | 15 |
| `nombre_historia` | Registrar y editar activos |
| `usuario` | Técnico y administrador |
| `puntos_estimados_esfuerzo` | 5 |
| `descripción_HU` | Como técnico, quiero registrar cada equipo con sus datos para tener un inventario confiable |
| `observaciones` | Aplica RN-06 y RN-22 |
| `criterios_aceptación` | 1. No permite código ni serial repetidos. 2. El código cumple el formato `ALT-XXX-0000`. 3. Al registrar, queda disponible y con su primer movimiento. 4. La lista filtra por tipo, estado, sede y responsable. 5. No existe la opción de borrar |

### HU-16

| Campo | Contenido |
|---|---|
| `número_priorizado` | 16 |
| `nombre_historia` | Mover un activo |
| `usuario` | Técnico y administrador |
| `puntos_estimados_esfuerzo` | 5 |
| `descripción_HU` | Como técnico, quiero registrar entregas, devoluciones, traslados y reparaciones para saber siempre quién tiene qué |
| `observaciones` | Aplica RN-21. Solo el administrador da de baja |
| `criterios_aceptación` | 1. Solo se ofrecen movimientos válidos para el estado. 2. Cada movimiento guarda autor, fecha y valores anterior y nuevo. 3. Un activo asignado no se puede dar de baja sin devolverlo. 4. Un activo dado de baja no admite más movimientos. 5. Si algo falla, no queda un cambio a medias |

### HU-17

| Campo | Contenido |
|---|---|
| `número_priorizado` | 17 |
| `nombre_historia` | Ver la hoja de vida y la etiqueta QR |
| `usuario` | Técnico y administrador |
| `puntos_estimados_esfuerzo` | 3 |
| `descripción_HU` | Como técnico, quiero escanear la etiqueta de un equipo para ver su historia en el sitio |
| `observaciones` | La cámara del celular lee el QR y abre la dirección. No se construye un lector propio |
| `criterios_aceptación` | 1. La hoja de vida muestra datos, movimientos y tickets relacionados. 2. El QR abre esa misma pantalla. 3. Sin sesión, primero pide entrar y luego abre el activo. 4. La etiqueta se imprime de 50 × 30 mm con código y QR |

### HU-18

| Campo | Contenido |
|---|---|
| `número_priorizado` | 18 |
| `nombre_historia` | Consultar mis equipos |
| `usuario` | Solicitante, técnico y administrador |
| `puntos_estimados_esfuerzo` | 2 |
| `descripción_HU` | Como empleado, quiero ver los equipos a mi cargo para reportar problemas sin buscar códigos |
| `observaciones` | Es la historia de referencia para estimar |
| `criterios_aceptación` | 1. Muestra solo equipos a cargo de quien consulta. 2. "Reportar problema" abre un ticket nuevo con el equipo ya elegido. 3. Sin equipos, muestra un mensaje informativo |

## 6. Conocimiento, configuración, avisos y reportes

### HU-19

| Campo | Contenido |
|---|---|
| `número_priorizado` | 19 |
| `nombre_historia` | Escribir y publicar artículos |
| `usuario` | Técnico y administrador |
| `puntos_estimados_esfuerzo` | 3 |
| `descripción_HU` | Como técnico, quiero publicar guías cortas para no repetir la misma explicación |
| `observaciones` | Aplica RN-24. El contenido es texto plano con párrafos |
| `criterios_aceptación` | 1. Se guarda como borrador o se publica. 2. El solicitante no ve borradores ni archivados. 3. El contenido tiene entre 50 y 10.000 caracteres. 4. Se muestran autor y fecha de actualización |

### HU-20

| Campo | Contenido |
|---|---|
| `número_priorizado` | 20 |
| `nombre_historia` | Buscar artículos y recibir sugerencias |
| `usuario` | Solicitante, técnico y administrador |
| `puntos_estimados_esfuerzo` | 3 |
| `descripción_HU` | Como solicitante, quiero ver guías relacionadas mientras escribo para resolverlo sin esperar |
| `observaciones` | Usa la búsqueda de texto completo de MySQL |
| `criterios_aceptación` | 1. Con 8 o más caracteres en el título aparecen hasta 3 artículos publicados. 2. La búsqueda espera medio segundo después de la última tecla. 3. Se puede abrir un artículo sin perder lo escrito. 4. Sin coincidencias, no aparece el bloque |

### HU-21

| Campo | Contenido |
|---|---|
| `número_priorizado` | 21 |
| `nombre_historia` | Configurar catálogos y tiempos |
| `usuario` | Administrador |
| `puntos_estimados_esfuerzo` | 5 |
| `descripción_HU` | Como administrador, quiero ajustar sedes, áreas, categorías, tipos, tiempos y festivos para no depender del proveedor |
| `observaciones` | Aplica RN-25 y RN-27 |
| `criterios_aceptación` | 1. Permite crear, editar, activar y desactivar, pero no borrar catálogos. 2. No permite nombres repetidos. 3. El tiempo de respuesta no puede superar al de solución. 4. Los cambios no alteran las fechas de tickets existentes. 5. Se pueden agregar y quitar festivos |

### HU-22

| Campo | Contenido |
|---|---|
| `número_priorizado` | 22 |
| `nombre_historia` | Recibir avisos internos |
| `usuario` | Solicitante, técnico y administrador |
| `puntos_estimados_esfuerzo` | 5 |
| `descripción_HU` | Como usuario, quiero que me avisen de los cambios que me interesan para no tener que revisar |
| `observaciones` | Aplica RN-29. La campana consulta cada 60 segundos |
| `criterios_aceptación` | 1. La campana muestra la cantidad sin leer. 2. Al abrir un aviso, lleva al ticket y queda leído. 3. Se pueden marcar todos. 4. Nadie recibe avisos de sus propias acciones |

### HU-23

| Campo | Contenido |
|---|---|
| `número_priorizado` | 23 |
| `nombre_historia` | Consultar el tablero |
| `usuario` | Técnico y administrador |
| `puntos_estimados_esfuerzo` | 5 |
| `descripción_HU` | Como coordinadora, quiero ver los indicadores en una pantalla para informar a gerencia en minutos |
| `observaciones` | Los cálculos están en la sección 12 de las reglas de negocio |
| `criterios_aceptación` | 1. Muestra estados, vencidos, cumplimiento, tiempos, satisfacción, categorías, carga y activos. 2. Filtra por fechas y sede. 3. Sin datos muestra un guion y no un error. 4. Los valores coinciden con una consulta manual a la base de datos |

### HU-24

| Campo | Contenido |
|---|---|
| `número_priorizado` | 24 |
| `nombre_historia` | Exportar reportes |
| `usuario` | Administrador |
| `puntos_estimados_esfuerzo` | 3 |
| `descripción_HU` | Como administrador, quiero descargar tickets y activos para trabajarlos en Excel |
| `observaciones` | Aplica RN-26. Máximo 5.000 filas |
| `criterios_aceptación` | 1. El archivo respeta los filtros aplicados. 2. Excel muestra bien tildes y columnas. 3. No incluye cédula ni fecha de nacimiento. 4. Un texto que empieza por `=`, `+`, `-` o `@` no se ejecuta como fórmula |

### HU-25

| Campo | Contenido |
|---|---|
| `número_priorizado` | 25 |
| `nombre_historia` | Usar Setto desde el celular |
| `usuario` | Solicitante, técnico y administrador |
| `puntos_estimados_esfuerzo` | 3 |
| `descripción_HU` | Como jefe de bodega, quiero usar el sistema desde el celular para reportar sin ir a un computador |
| `observaciones` | La misma aplicación React se empaqueta con Capacitor. Las pantallas ya nacen responsivas en cada historia |
| `criterios_aceptación` | 1. Todas las pantallas funcionan en 360 píxeles sin desplazamiento horizontal de la página. 2. El APK se instala en Android 10 o superior y permite iniciar sesión. 3. Se puede adjuntar una foto de la cámara. 4. Sin conexión aparece un mensaje y la opción de reintentar |
