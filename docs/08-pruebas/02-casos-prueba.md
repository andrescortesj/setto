# Casos de prueba

> Setto · Versión 1.0 · 24 de diciembre de 2026

## 1. Cómo usar este documento

- La sección 2 tiene la plantilla vacía para crear casos nuevos.
- La sección 4 contiene 20 casos listos para ejecutar durante la construcción.
- `salida_obtenida`, `resultado`, `seguimiento`, `evidencia` y `firma_aprobación` se completan **al ejecutar**. Hasta entonces muestran "Sin ejecutar".
- `fecha_revisión` es la fecha programada. Al ejecutar se reemplaza por la real.
- En producción nunca se ejecutan casos que crean datos.

## 2. Plantilla

| Campo | Qué se escribe |
|---|---|
| `nombre_proyecto` | Setto |
| `nombre_caso` | Frase corta que diga qué se comprueba |
| `fecha_revisión` | Fecha de ejecución |
| `descripción` | Tipo, método y propósito |
| `ambiente` | Web o móvil, sistema, navegador y servidor |
| `herramienta` | Con qué se ejecuta |
| `autor` | Responsable |
| `número_caso` | Consecutivo de tres cifras |
| `salida_esperada` | Resultado según los requisitos |
| `salida_obtenida` | Lo que ocurrió de verdad |
| `resultado` | Aprobado, en seguimiento o rechazado |
| `seguimiento` | Código del *issue* si hubo diferencia |
| `severidad` | Alto, medio o bajo si falla |
| `evidencia` | Ruta de la captura, video o informe |
| `firma_aprobación` | Nombre y firma de quien revisa |

Fuera de la tabla se agregan los requisitos asociados, las precondiciones y los pasos.

### 2.1 Valores de `resultado`

| Valor | Cuándo |
|---|---|
| **Aprobado** | La salida obtenida coincide con la esperada |
| **En seguimiento** | Hay una duda o diferencia menor por aclarar |
| **Rechazado** | No coincide. Requiere corrección y nueva ejecución |

## 3. Índice

| N.º | Caso | Asociado a | Severidad si falla |
|---|---|---|---|
| 001 | Ingreso correcto por rol | HU-01 | Alto |
| 002 | Bloqueo por intentos fallidos | HU-01, RN-03 | Alto |
| 003 | Registro con datos en los límites | HU-02, RN-01, RN-02 | Medio |
| 004 | Permisos de solicitante | HU-04, HU-07, RN-20 | Alto |
| 005 | Desactivar usuario con equipos | HU-04, RN-05, RN-23 | Medio |
| 006 | Crear ticket completo | HU-05, RN-07, RN-08 | Alto |
| 007 | Validación de campos del ticket | HU-05 | Medio |
| 008 | Matriz de prioridad | HU-05, RN-07 | Alto |
| 009 | Horas hábiles con festivo y fin de semana | HU-05, HU-14, RN-09 | Alto |
| 010 | Dos técnicos toman el mismo ticket | HU-08, RN-12 | Alto |
| 011 | Transiciones no permitidas | HU-09, RN-11 | Alto |
| 012 | Comentario interno oculto | HU-10, RN-19 | Alto |
| 013 | Archivos permitidos y rechazados | HU-11, RN-18 | Alto |
| 014 | Pausa y reanudación del reloj | HU-14, RN-10 | Alto |
| 015 | Calificar, reabrir y cierre automático | HU-13, RN-15, RN-16, RN-17 | Alto |
| 016 | Vida completa de un activo | HU-15, HU-16, RN-21 | Alto |
| 017 | Código y serial repetidos | HU-15, RN-22 | Medio |
| 018 | Indicadores del tablero | HU-23 | Medio |
| 019 | Uso en el celular y sin conexión | HU-25, RNF-11 | Medio |
| 020 | Rendimiento con 25 usuarios | RNF-01, RNF-04 | Medio |

Los casos 001, 006, 010, 015, 016 y 019 cubren flujos principales. Los casos 003, 007, 009, 013 y 017 cubren bordes y validaciones. Los casos 002, 004, 012 y 013 cubren seguridad.

---

## 4. Casos

### Caso 001. Ingreso correcto por rol

**Asociado a:** HU-01

**Precondiciones:** Hay un usuario activo de cada rol.

**Pasos**

1. Abrir `/iniciar-sesion`.
2. Escribir correo y contraseña del solicitante y pulsar Entrar.
3. Repetir con técnico y administrador.

| Campo | Contenido |
|---|---|
| `nombre_proyecto` | Setto |
| `nombre_caso` | Ingreso correcto por rol |
| `fecha_revisión` | 12 de febrero de 2027 |
| `descripción` | Funcional, manual y automatizada. Comprobar que cada rol llega a su inicio |
| `ambiente` | Web. Windows 11, Chrome y Firefox actuales, API en Node 26, MySQL 8.4, semilla de demostración |
| `herramienta` | Playwright |
| `autor` | Integrante 3 |
| `número_caso` | 001 |
| `salida_esperada` | Solicitante ve sus tickets y equipos. Técnico y administrador ven los indicadores. El menú coincide con el rol |
| `salida_obtenida` | Sin ejecutar |
| `resultado` | Sin ejecutar |
| `seguimiento` | Sin ejecutar |
| `severidad` | Alto |
| `evidencia` | Sin ejecutar |
| `firma_aprobación` | Sin ejecutar |

### Caso 002. Bloqueo por intentos fallidos

**Asociado a:** HU-01, RN-03

**Precondiciones:** Usuario activo sin intentos fallidos.

**Pasos**

1. Enviar cinco contraseñas erróneas.
2. Enviar la correcta.
3. Adelantar 15 minutos el reloj de la prueba y enviar la correcta.

| Campo | Contenido |
|---|---|
| `nombre_proyecto` | Setto |
| `nombre_caso` | Bloqueo por intentos fallidos |
| `fecha_revisión` | 12 de febrero de 2027 |
| `descripción` | Seguridad, automatizada. Comprobar el límite de intentos |
| `ambiente` | Servidor. Node 26 y MySQL 8.4, ambiente automático |
| `herramienta` | Vitest y Supertest |
| `autor` | Integrante 1 |
| `número_caso` | 002 |
| `salida_esperada` | Intentos 1 a 4: 401. Intento 5: 423. La correcta durante el bloqueo: 423. Después de 15 minutos: 200 |
| `salida_obtenida` | Sin ejecutar |
| `resultado` | Sin ejecutar |
| `seguimiento` | Sin ejecutar |
| `severidad` | Alto |
| `evidencia` | Sin ejecutar |
| `firma_aprobación` | Sin ejecutar |

### Caso 003. Registro con datos en los límites

**Asociado a:** HU-02, RN-01, RN-02

**Precondiciones:** No existe el correo usado.

**Pasos**

1. Usar un correo de otro dominio.
2. Usar cédula de 5 dígitos y de 11.
3. Usar fecha de nacimiento de quien cumple 18 años mañana y de quien los cumple hoy.
4. Usar contraseña de 9 y de 10 caracteres.
5. Usar nombre con números.
6. Enviar con todo válido.

| Campo | Contenido |
|---|---|
| `nombre_proyecto` | Setto |
| `nombre_caso` | Registro con datos en los límites |
| `fecha_revisión` | 12 de febrero de 2027 |
| `descripción` | Validación y borde, manual. Comprobar formatos y mensajes |
| `ambiente` | Web. Windows 11, Chrome y Firefox actuales, API en Node 26, MySQL 8.4, semilla de demostración |
| `herramienta` | Navegador |
| `autor` | Integrante 3 |
| `número_caso` | 003 |
| `salida_esperada` | Se rechazan con mensaje junto al campo: otro dominio, 5 y 11 dígitos, menor de 18, 9 caracteres y números en el nombre. Se aceptan 18 años hoy y 10 caracteres. La cuenta queda pendiente |
| `salida_obtenida` | Sin ejecutar |
| `resultado` | Sin ejecutar |
| `seguimiento` | Sin ejecutar |
| `severidad` | Medio |
| `evidencia` | Sin ejecutar |
| `firma_aprobación` | Sin ejecutar |

### Caso 004. Permisos de solicitante

**Asociado a:** HU-04, HU-07, RN-20

**Precondiciones:** Paola con sesión. Existe el ticket 1 de Yesid.

**Pasos**

1. Pedir `GET /usuarios`.
2. Pedir `GET /tickets/1`.
3. Enviar `POST /usuarios` con datos válidos.
4. Abrir `/usuarios` en el navegador.

| Campo | Contenido |
|---|---|
| `nombre_proyecto` | Setto |
| `nombre_caso` | Permisos de solicitante |
| `fecha_revisión` | 26 de febrero de 2027 |
| `descripción` | Seguridad, automatizada. Comprobar que no accede a lo ajeno |
| `ambiente` | Servidor. Node 26 y MySQL 8.4, ambiente automático |
| `herramienta` | Postman |
| `autor` | Integrante 3 |
| `número_caso` | 004 |
| `salida_esperada` | 403, 404 y 403 en la API. En el navegador, pantalla Sin permiso |
| `salida_obtenida` | Sin ejecutar |
| `resultado` | Sin ejecutar |
| `seguimiento` | Sin ejecutar |
| `severidad` | Alto |
| `evidencia` | Sin ejecutar |
| `firma_aprobación` | Sin ejecutar |

### Caso 005. Desactivar usuario con equipos

**Asociado a:** HU-04, RN-05, RN-23

**Precondiciones:** Paola tiene el activo ALT-PTL-0002. Luisa es la única administradora.

**Pasos**

1. Desactivar a Paola.
2. Desactivar a Luisa con su propia sesión.
3. Desactivar a un usuario sin equipos ni tickets por atender.

| Campo | Contenido |
|---|---|
| `nombre_proyecto` | Setto |
| `nombre_caso` | Desactivar usuario con equipos |
| `fecha_revisión` | 12 de febrero de 2027 |
| `descripción` | Regla de negocio, automatizada. Impedir pérdidas de control |
| `ambiente` | Servidor. Node 26 y MySQL 8.4, ambiente automático |
| `herramienta` | Vitest y Supertest |
| `autor` | Integrante 1 |
| `número_caso` | 005 |
| `salida_esperada` | 422 con la cantidad de equipos. 422 por ser su cuenta. 200 y sesiones cerradas en el tercero |
| `salida_obtenida` | Sin ejecutar |
| `resultado` | Sin ejecutar |
| `seguimiento` | Sin ejecutar |
| `severidad` | Medio |
| `evidencia` | Sin ejecutar |
| `firma_aprobación` | Sin ejecutar |

### Caso 006. Crear ticket completo

**Asociado a:** HU-05, RN-07, RN-08

**Precondiciones:** Yesid con sesión y el activo ALT-IMP-0001 a cargo.

**Pasos**

1. Abrir Nuevo ticket.
2. Escribir título y descripción.
3. Elegir Impresoras y el equipo.
4. Elegir A mi equipo o área y No puedo trabajar.
5. Enviar.

| Campo | Contenido |
|---|---|
| `nombre_proyecto` | Setto |
| `nombre_caso` | Crear ticket completo |
| `fecha_revisión` | 26 de febrero de 2027 |
| `descripción` | Funcional, automatizada. Comprobar el recorrido principal |
| `ambiente` | Web. Windows 11, Chrome y Firefox actuales, API en Node 26, MySQL 8.4, semilla de demostración |
| `herramienta` | Playwright |
| `autor` | Integrante 3 |
| `número_caso` | 006 |
| `salida_esperada` | Se crea en Abierto, con código TK y prioridad Alta. La fecha de solución está a 10 horas hábiles |
| `salida_obtenida` | Sin ejecutar |
| `resultado` | Sin ejecutar |
| `seguimiento` | Sin ejecutar |
| `severidad` | Alto |
| `evidencia` | Sin ejecutar |
| `firma_aprobación` | Sin ejecutar |

### Caso 007. Validación de campos del ticket

**Asociado a:** HU-05

**Precondiciones:** Solicitante con sesión.

**Pasos**

1. Enviar vacío.
2. Título de 7, 8, 120 y 121 caracteres.
3. Descripción de 14, 15, 2.000 y 2.001 caracteres.
4. Descripción con tildes, emojis, comillas y `<b>texto</b>`.

| Campo | Contenido |
|---|---|
| `nombre_proyecto` | Setto |
| `nombre_caso` | Validación de campos del ticket |
| `fecha_revisión` | 26 de febrero de 2027 |
| `descripción` | Validación y borde, manual. Comprobar longitudes y caracteres |
| `ambiente` | Web. Windows 11, Chrome y Firefox actuales, API en Node 26, MySQL 8.4, semilla de demostración |
| `herramienta` | Navegador |
| `autor` | Integrante 3 |
| `número_caso` | 007 |
| `salida_esperada` | Se rechazan vacío, 7, 121, 14 y 2.001. Se aceptan 8, 120, 15 y 2.000. Los caracteres especiales se ven como se escribieron y las etiquetas no se interpretan |
| `salida_obtenida` | Sin ejecutar |
| `resultado` | Sin ejecutar |
| `seguimiento` | Sin ejecutar |
| `severidad` | Medio |
| `evidencia` | Sin ejecutar |
| `firma_aprobación` | Sin ejecutar |

### Caso 008. Matriz de prioridad

**Asociado a:** HU-05, RN-07

**Precondiciones:** Ninguna.

**Pasos**

1. Llamar `calcularPrioridad` con cada pareja de impacto y urgencia.
2. Llamarla con un valor inexistente.

| Campo | Contenido |
|---|---|
| `nombre_proyecto` | Setto |
| `nombre_caso` | Matriz de prioridad |
| `fecha_revisión` | 26 de febrero de 2027 |
| `descripción` | Unitaria, automatizada. Comprobar las nueve combinaciones |
| `ambiente` | Servidor. Node 26 y MySQL 8.4, ambiente automático |
| `herramienta` | Vitest |
| `autor` | Integrante 1 |
| `número_caso` | 008 |
| `salida_esperada` | Las nueve coinciden con la matriz. El valor inexistente produce un error de validación |
| `salida_obtenida` | Sin ejecutar |
| `resultado` | Sin ejecutar |
| `seguimiento` | Sin ejecutar |
| `severidad` | Alto |
| `evidencia` | Sin ejecutar |
| `firma_aprobación` | Sin ejecutar |

### Caso 009. Horas hábiles con festivo y fin de semana

**Asociado a:** HU-05, HU-14, RN-09

**Precondiciones:** Festivo del 22 de marzo de 2027 en la lista.

**Pasos**

1. Ejecutar los siete ejemplos del documento de reglas.
2. Contar minutos hábiles entre cada inicio y su resultado.

| Campo | Contenido |
|---|---|
| `nombre_proyecto` | Setto |
| `nombre_caso` | Horas hábiles con festivo y fin de semana |
| `fecha_revisión` | 26 de febrero de 2027 |
| `descripción` | Unitaria y borde, automatizada. Comprobar el cálculo más delicado |
| `ambiente` | Servidor. Node 26 y MySQL 8.4, ambiente automático |
| `herramienta` | Vitest |
| `autor` | Integrante 1 |
| `número_caso` | 009 |
| `salida_esperada` | Los siete resultados coinciden y la función inversa devuelve los minutos originales |
| `salida_obtenida` | Sin ejecutar |
| `resultado` | Sin ejecutar |
| `seguimiento` | Sin ejecutar |
| `severidad` | Alto |
| `evidencia` | Sin ejecutar |
| `firma_aprobación` | Sin ejecutar |

### Caso 010. Dos técnicos toman el mismo ticket

**Asociado a:** HU-08, RN-12

**Precondiciones:** Ticket abierto. Camilo y Sandra con sesión.

**Pasos**

1. Enviar las dos peticiones de asignación al mismo tiempo.
2. Consultar el ticket y su historial.

| Campo | Contenido |
|---|---|
| `nombre_proyecto` | Setto |
| `nombre_caso` | Dos técnicos toman el mismo ticket |
| `fecha_revisión` | 12 de marzo de 2027 |
| `descripción` | Concurrencia, automatizada. Comprobar que solo uno lo obtiene |
| `ambiente` | Servidor. Node 26 y MySQL 8.4, ambiente automático |
| `herramienta` | Vitest y Supertest |
| `autor` | Integrante 3 |
| `número_caso` | 010 |
| `salida_esperada` | Una respuesta 200 y otra 409. Un solo técnico y una sola asignación en el historial |
| `salida_obtenida` | Sin ejecutar |
| `resultado` | Sin ejecutar |
| `seguimiento` | Sin ejecutar |
| `severidad` | Alto |
| `evidencia` | Sin ejecutar |
| `firma_aprobación` | Sin ejecutar |

### Caso 011. Transiciones no permitidas

**Asociado a:** HU-09, RN-11

**Precondiciones:** Un ticket en cada estado.

**Pasos**

1. Intentar cada cambio que no está en la tabla.
2. Intentar un cambio válido con un técnico que no es el asignado.

| Campo | Contenido |
|---|---|
| `nombre_proyecto` | Setto |
| `nombre_caso` | Transiciones no permitidas |
| `fecha_revisión` | 12 de marzo de 2027 |
| `descripción` | Regla de negocio, automatizada. Comprobar toda la tabla de estados |
| `ambiente` | Servidor. Node 26 y MySQL 8.4, ambiente automático |
| `herramienta` | Vitest |
| `autor` | Integrante 1 |
| `número_caso` | 011 |
| `salida_esperada` | 422 en todas las transiciones inválidas y 403 para el técnico ajeno. Ningún ticket cambia |
| `salida_obtenida` | Sin ejecutar |
| `resultado` | Sin ejecutar |
| `seguimiento` | Sin ejecutar |
| `severidad` | Alto |
| `evidencia` | Sin ejecutar |
| `firma_aprobación` | Sin ejecutar |

### Caso 012. Comentario interno oculto

**Asociado a:** HU-10, RN-19

**Precondiciones:** Ticket 2 de Paola con técnico asignado.

**Pasos**

1. Como técnico, crear un comentario interno y uno público.
2. Como Paola, pedir el detalle.
3. Como Paola, enviar un comentario con `es_interno` verdadero.

| Campo | Contenido |
|---|---|
| `nombre_proyecto` | Setto |
| `nombre_caso` | Comentario interno oculto |
| `fecha_revisión` | 12 de marzo de 2027 |
| `descripción` | Seguridad, automatizada. Comprobar que no se filtra información |
| `ambiente` | Servidor. Node 26 y MySQL 8.4, ambiente automático |
| `herramienta` | Postman |
| `autor` | Integrante 3 |
| `número_caso` | 012 |
| `salida_esperada` | El detalle de Paola incluye solo el público. El tercer paso responde 403 |
| `salida_obtenida` | Sin ejecutar |
| `resultado` | Sin ejecutar |
| `seguimiento` | Sin ejecutar |
| `severidad` | Alto |
| `evidencia` | Sin ejecutar |
| `firma_aprobación` | Sin ejecutar |

### Caso 013. Archivos permitidos y rechazados

**Asociado a:** HU-11, RN-18

**Precondiciones:** Ticket propio sin adjuntos.

**Pasos**

1. Subir JPG de 4,9 MB y PDF de 1 MB.
2. Subir PNG de 5,1 MB.
3. Subir un `.exe` renombrado como `.jpg`.
4. Completar 5 archivos y subir otro.
5. Pedir la descarga con otro solicitante.

| Campo | Contenido |
|---|---|
| `nombre_proyecto` | Setto |
| `nombre_caso` | Archivos permitidos y rechazados |
| `fecha_revisión` | 12 de marzo de 2027 |
| `descripción` | Validación y seguridad, manual. Comprobar tipo, tamaño y cantidad |
| `ambiente` | Web. Windows 11, Chrome y Firefox actuales, API en Node 26, MySQL 8.4, semilla de demostración |
| `herramienta` | Navegador y Postman |
| `autor` | Integrante 3 |
| `número_caso` | 013 |
| `salida_esperada` | Se aceptan los del paso 1. Los pasos 2 y 3 responden 400. El sexto archivo responde 422. La descarga ajena responde 404 |
| `salida_obtenida` | Sin ejecutar |
| `resultado` | Sin ejecutar |
| `seguimiento` | Sin ejecutar |
| `severidad` | Alto |
| `evidencia` | Sin ejecutar |
| `firma_aprobación` | Sin ejecutar |

### Caso 014. Pausa y reanudación del reloj

**Asociado a:** HU-14, RN-10

**Precondiciones:** Ticket en proceso con límite el martes a las 15:00.

**Pasos**

1. Poner en espera el lunes a las 16:00.
2. Retomar el martes a las 9:00.

| Campo | Contenido |
|---|---|
| `nombre_proyecto` | Setto |
| `nombre_caso` | Pausa y reanudación del reloj |
| `fecha_revisión` | 2 de abril de 2027 |
| `descripción` | Regla de negocio, automatizada. Comprobar que la espera no consume tiempo |
| `ambiente` | Servidor. Node 26 y MySQL 8.4, ambiente automático |
| `herramienta` | Vitest |
| `autor` | Integrante 1 |
| `número_caso` | 014 |
| `salida_esperada` | El límite pasa a martes 18:00, `minutos_en_espera` es 180 e `inicio_espera` queda vacío |
| `salida_obtenida` | Sin ejecutar |
| `resultado` | Sin ejecutar |
| `seguimiento` | Sin ejecutar |
| `severidad` | Alto |
| `evidencia` | Sin ejecutar |
| `firma_aprobación` | Sin ejecutar |

### Caso 015. Calificar, reabrir y cierre automático

**Asociado a:** HU-13, RN-15, RN-16, RN-17

**Precondiciones:** Tres tickets resueltos.

**Pasos**

1. Cerrar el primero con 2 sin comentario y luego con comentario.
2. Reabrir el segundo a las 29 horas hábiles.
3. Ejecutar la tarea sobre el tercero a las 30 horas hábiles.

| Campo | Contenido |
|---|---|
| `nombre_proyecto` | Setto |
| `nombre_caso` | Calificar, reabrir y cierre automático |
| `fecha_revisión` | 2 de abril de 2027 |
| `descripción` | Funcional y borde, automatizada. Comprobar el cierre del ciclo |
| `ambiente` | Servidor. Node 26 y MySQL 8.4, ambiente automático |
| `herramienta` | Vitest y Supertest |
| `autor` | Integrante 3 |
| `número_caso` | 015 |
| `salida_esperada` | Sin comentario responde 400 y con él se cierra. El segundo vuelve a En proceso con una reapertura. El tercero queda cerrado sin calificación |
| `salida_obtenida` | Sin ejecutar |
| `resultado` | Sin ejecutar |
| `seguimiento` | Sin ejecutar |
| `severidad` | Alto |
| `evidencia` | Sin ejecutar |
| `firma_aprobación` | Sin ejecutar |

### Caso 016. Vida completa de un activo

**Asociado a:** HU-15, HU-16, RN-21

**Precondiciones:** Técnico y administradora con sesión.

**Pasos**

1. Registrar un portátil.
2. Asignarlo a Andrés.
3. Intentar darlo de baja como administradora.
4. Registrar la devolución y darlo de baja.
5. Intentar asignarlo otra vez.

| Campo | Contenido |
|---|---|
| `nombre_proyecto` | Setto |
| `nombre_caso` | Vida completa de un activo |
| `fecha_revisión` | 16 de abril de 2027 |
| `descripción` | Funcional, automatizada. Comprobar movimientos e historia |
| `ambiente` | Web. Windows 11, Chrome y Firefox actuales, API en Node 26, MySQL 8.4, semilla de demostración |
| `herramienta` | Playwright |
| `autor` | Integrante 3 |
| `número_caso` | 016 |
| `salida_esperada` | La baja no se ofrece mientras está asignado. Al final queda dado de baja, con cuatro movimientos y sin acciones disponibles |
| `salida_obtenida` | Sin ejecutar |
| `resultado` | Sin ejecutar |
| `seguimiento` | Sin ejecutar |
| `severidad` | Alto |
| `evidencia` | Sin ejecutar |
| `firma_aprobación` | Sin ejecutar |

### Caso 017. Código y serial repetidos

**Asociado a:** HU-15, RN-22

**Precondiciones:** Existe ALT-PTL-0002.

**Pasos**

1. Registrar otro con el mismo código.
2. Registrar con el mismo serial.
3. Usar el código `ALT-PTL-3`.
4. Usar garantía anterior a la compra.

| Campo | Contenido |
|---|---|
| `nombre_proyecto` | Setto |
| `nombre_caso` | Código y serial repetidos |
| `fecha_revisión` | 16 de abril de 2027 |
| `descripción` | Validación, manual. Comprobar que el inventario no tenga duplicados |
| `ambiente` | Web. Windows 11, Chrome y Firefox actuales, API en Node 26, MySQL 8.4, semilla de demostración |
| `herramienta` | Navegador |
| `autor` | Integrante 3 |
| `número_caso` | 017 |
| `salida_esperada` | Los cuatro se rechazan con el mensaje junto al campo y se conserva lo escrito |
| `salida_obtenida` | Sin ejecutar |
| `resultado` | Sin ejecutar |
| `seguimiento` | Sin ejecutar |
| `severidad` | Medio |
| `evidencia` | Sin ejecutar |
| `firma_aprobación` | Sin ejecutar |

### Caso 018. Indicadores del tablero

**Asociado a:** HU-23

**Precondiciones:** Semilla de demostración recién cargada.

**Pasos**

1. Abrir Reportes con el mes actual.
2. Comparar cada cifra con una consulta directa.
3. Filtrar por una sede.
4. Elegir un rango sin datos.

| Campo | Contenido |
|---|---|
| `nombre_proyecto` | Setto |
| `nombre_caso` | Indicadores del tablero |
| `fecha_revisión` | 30 de abril de 2027 |
| `descripción` | Funcional, manual. Comprobar que las cifras son ciertas |
| `ambiente` | Web. Windows 11, Chrome y Firefox actuales, API en Node 26, MySQL 8.4, semilla de demostración |
| `herramienta` | Navegador y MySQL Workbench |
| `autor` | Integrante 3 |
| `número_caso` | 018 |
| `salida_esperada` | Las cifras coinciden. El filtro cambia los valores. Sin datos aparecen guiones y no errores |
| `salida_obtenida` | Sin ejecutar |
| `resultado` | Sin ejecutar |
| `seguimiento` | Sin ejecutar |
| `severidad` | Medio |
| `evidencia` | Sin ejecutar |
| `firma_aprobación` | Sin ejecutar |

### Caso 019. Uso en el celular y sin conexión

**Asociado a:** HU-25, RNF-11

**Precondiciones:** APK instalado. Yesid con cuenta activa.

**Pasos**

1. Iniciar sesión.
2. Escribir un ticket con foto de la cámara.
3. Activar el modo avión y enviar.
4. Quitar el modo avión y reintentar.

| Campo | Contenido |
|---|---|
| `nombre_proyecto` | Setto |
| `nombre_caso` | Uso en el celular y sin conexión |
| `fecha_revisión` | 30 de abril de 2027 |
| `descripción` | Compatibilidad, manual. Comprobar el APK en condiciones reales |
| `ambiente` | Móvil. Android 10 o superior, APK y Chrome, ambiente de ensayo |
| `herramienta` | Dispositivo real |
| `autor` | Integrante 2 |
| `número_caso` | 019 |
| `salida_esperada` | Aparece el aviso sin conexión y se conserva lo escrito. Al reintentar se crea un solo ticket con su foto |
| `salida_obtenida` | Sin ejecutar |
| `resultado` | Sin ejecutar |
| `seguimiento` | Sin ejecutar |
| `severidad` | Medio |
| `evidencia` | Sin ejecutar |
| `firma_aprobación` | Sin ejecutar |

### Caso 020. Rendimiento con 25 usuarios

**Asociado a:** RNF-01, RNF-04

**Precondiciones:** 10.000 tickets, 250 usuarios y 420 activos.

**Pasos**

1. Consultar `/tickets` con filtros durante 30 segundos y 25 conexiones.
2. Repetir con `/activos` y `/reportes/resumen`.

| Campo | Contenido |
|---|---|
| `nombre_proyecto` | Setto |
| `nombre_caso` | Rendimiento con 25 usuarios |
| `fecha_revisión` | 5 de mayo de 2027 |
| `descripción` | Rendimiento, automatizada. Comprobar los tiempos con volumen |
| `ambiente` | Ensayo. Máquina virtual con Ubuntu Server 24.04, Docker, 10.000 tickets cargados |
| `herramienta` | autocannon |
| `autor` | Integrante 3 |
| `número_caso` | 020 |
| `salida_esperada` | El 95 % de las listas responde en 800 ms o menos y no hay errores. El resumen se mide y se registra como referencia |
| `salida_obtenida` | Sin ejecutar |
| `resultado` | Sin ejecutar |
| `seguimiento` | Sin ejecutar |
| `severidad` | Medio |
| `evidencia` | Sin ejecutar |
| `firma_aprobación` | Sin ejecutar |

---

## 5. Validaciones que todo formulario debe pasar

| Dato | Valores por probar |
|---|---|
| Texto | Vacío, solo espacios, mínimo menos uno, mínimo, máximo, máximo más uno, tildes, emojis, comillas y etiquetas HTML |
| Número | Cero, negativo, decimal, letras y muy grande |
| Fecha | Imposible (30 de febrero), futura, muy antigua y límite exacto |
| Lista | Sin elegir y valor inexistente enviado a la API |
| Archivo | Vacío, muy grande, extensión falsa y nombre con caracteres especiales |
| Correo | Sin arroba, otro dominio, mayúsculas y espacios al final |

## 6. Resumen por ronda

Se copia esta tabla en cada informe de iteración.

| Ronda | Fecha | Planeados | Ejecutados | Aprobados | En seguimiento | Rechazados | Responsable |
|---|---|---:|---:|---:|---:|---:|---|
