# Validación temprana con prototipos

> Setto · Versión 1.0 · 24 de diciembre de 2026

## 1. Objetivo

Comprobar con usuarios reales que las pantallas críticas se entienden **antes** de programarlas. Corregir un dibujo toma minutos. Corregir una pantalla terminada toma días.

## 2. Método

| Elemento | Definición |
|---|---|
| Material | Bocetos de [Pantallas](../05-interfaz/03-pantallas.md) convertidos en prototipo navegable en Figma |
| Participantes | 5 personas: Paola Rentería, Yesid Barrios, Camilo Ospina, Luisa Fernanda Cárdenas y un empleado de Cali |
| Sesión | 20 minutos por persona, con pantalla compartida |
| Conduce | Integrante 2. Toma notas el Integrante 3 |
| Fecha | 25 y 26 de enero de 2027, en la iteración 0 |
| Regla | No se explica la pantalla. Se pide la tarea y se observa |

## 3. Pantallas elegidas

| Pantalla | Historia | Por qué es crítica |
|---|---|---|
| P01 Inicio de sesión | HU-01 | Todos pasan por ella |
| P02 Registro | HU-02 | Pide datos personales |
| P06 Nuevo ticket | HU-05 | Es la función principal |
| P07 Detalle de ticket | HU-07, HU-08 y HU-13 | Concentra más acciones |
| P10 Hoja de vida del activo | HU-16 | Evita la pérdida de equipos |

---

## 4. Casos de prueba de prototipo

### VP-01

| Campo | Contenido |
|---|---|
| `objetivo` | Comprobar que una persona entra y entiende los mensajes de error |
| `identificador` | VP-01 |
| `requisito_o_HU_asociada` | RF-01, HU-01 |
| `precondiciones` | Prototipo abierto en P01. Se entrega un correo y una contraseña de ejemplo |

| Paso | Resultado esperado |
|---|---|
| 1. Pedir "entra al sistema" | Ubica los dos campos sin ayuda |
| 2. Simular una contraseña errónea | Lee el mensaje y dice con sus palabras qué pasó |
| 3. Preguntar qué haría si olvidó la contraseña | Señala el texto que indica llamar a TI |
| 4. Entrar con los datos correctos | Reconoce que está en su inicio |

### VP-02

| Campo | Contenido |
|---|---|
| `objetivo` | Comprobar que el registro se completa y se entiende por qué se piden datos personales |
| `identificador` | VP-02 |
| `requisito_o_HU_asociada` | RF-02, HU-02 |
| `precondiciones` | Prototipo abierto en P02 |

| Paso | Resultado esperado |
|---|---|
| 1. Pedir "crea tu cuenta" | Completa los campos en orden y sin preguntar |
| 2. Simular un correo personal | Entiende que debe usar el corporativo |
| 3. Preguntar para qué se usa la cédula | Responde "para verificar mi identidad" al leer la ayuda |
| 4. Enviar el formulario | Entiende que debe esperar una aprobación |

### VP-03

| Campo | Contenido |
|---|---|
| `objetivo` | Medir si se crea un ticket en 2 minutos o menos |
| `identificador` | VP-03 |
| `requisito_o_HU_asociada` | RF-05, HU-05, RNF-10 |
| `precondiciones` | Sesión simulada de solicitante en P04. Situación: "la impresora de guías no funciona y hay un camión esperando" |

| Paso | Resultado esperado |
|---|---|
| 1. Pedir "reporta el problema" | Encuentra "Nuevo ticket" en menos de 10 segundos |
| 2. Escribir el título | Nota los artículos sugeridos |
| 3. Responder las dos preguntas | Elige "A mi equipo o área" y "No puedo trabajar" sin pedir aclaración |
| 4. Adjuntar una foto | Ubica el botón |
| 5. Enviar | Encuentra el código y el tiempo estimado. Total de 2 minutos o menos |

### VP-04

| Campo | Contenido |
|---|---|
| `objetivo` | Comprobar que el técnico identifica lo urgente y sabe qué hacer |
| `identificador` | VP-04 |
| `requisito_o_HU_asociada` | RF-08, RF-09, RF-14, HU-08, HU-09, HU-14 |
| `precondiciones` | Sesión simulada de técnico en P05 con un ticket vencido, uno por vencer y dos en tiempo |

| Paso | Resultado esperado |
|---|---|
| 1. Preguntar qué atendería primero | Elige el vencido |
| 2. Pedir "tómalo y empieza" | Usa "Tomar ticket" y después "Iniciar atención" |
| 3. Pedir "falta que el usuario te diga el modelo" | Usa "Poner en espera" y escribe el motivo |
| 4. Preguntar si el tiempo sigue corriendo | Responde que está en pausa |

### VP-05

| Campo | Contenido |
|---|---|
| `objetivo` | Comprobar que el solicitante entiende la diferencia entre confirmar y reabrir |
| `identificador` | VP-05 |
| `requisito_o_HU_asociada` | RF-13, HU-13 |
| `precondiciones` | Sesión simulada de solicitante en P07 con un ticket resuelto |

| Paso | Resultado esperado |
|---|---|
| 1. Decir "ya funciona, ciérralo" | Usa "Sí, quedó resuelto" y califica |
| 2. Calificar con 2 | Nota que el comentario es obligatorio |
| 3. Volver y decir "sigue fallando" | Usa "No, sigue fallando" y escribe el motivo |

### VP-06

| Campo | Contenido |
|---|---|
| `objetivo` | Comprobar que se registra la entrega de un equipo |
| `identificador` | VP-06 |
| `requisito_o_HU_asociada` | RF-16, HU-16 |
| `precondiciones` | Sesión simulada de técnico en P10 con un portátil disponible |

| Paso | Resultado esperado |
|---|---|
| 1. Decir "entrégaselo a Paola" | Usa "Registrar movimiento" y elige "Asignar" |
| 2. Buscar a la persona | La encuentra por nombre |
| 3. Confirmar | Reconoce el nuevo responsable y el movimiento en la historia |

---

## 5. Criterio de aceptación

| Resultado | Decisión |
|---|---|
| 4 o 5 personas completan la tarea sin ayuda | Se aprueba la pantalla |
| 3 personas la completan | Se ajusta y se prueba de nuevo con 2 personas |
| 2 o menos | Se rediseña antes de programar |

## 6. Registro de hallazgos

| Campo | Qué se anota |
|---|---|
| Código | VP-nn y número de hallazgo |
| Pantalla | Código de la pantalla |
| Qué ocurrió | Lo que hizo la persona, no lo que opina el equipo |
| Gravedad | Alta (no terminó), media (dudó) o baja (comentario) |
| Decisión | Ajuste acordado y responsable |

Los ajustes aprobados se escriben en el documento de pantallas y, si cambian el comportamiento, también en la historia de usuario.
