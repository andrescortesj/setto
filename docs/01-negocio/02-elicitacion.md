# Elicitación de requisitos

> Setto · Versión 1.0 · 24 de diciembre de 2026

## 1. Objetivo y alcance

Conocer cómo se pide y se presta hoy el soporte tecnológico en Distribuidora Altavela S.A.S., qué necesitan las personas y qué restricciones existen, para definir requisitos verificables. Se cubrieron las cuatro sedes y los tres perfiles que usarán el sistema.

## 2. Fuentes de requisitos

| Tipo de fuente | Fuente concreta | Qué aportó |
|---|---|---|
| Personas | Coordinadora de TI, técnicos, jefe de bodega, asistente comercial | Necesidades y problemas reales |
| Documentos | 3 hojas de cálculo de inventario, 100 solicitudes de octubre de 2026 | Campos necesarios y línea base de tiempos |
| Procesos | Observación de una mañana de soporte en Bogotá | Interrupciones y pasos no escritos |
| Sistemas similares | GLPI, como referencia conceptual | Vocabulario del dominio y funciones habituales |
| Normas | Ley 1581 de 2012 sobre datos personales | Autorización, finalidad y mínimo de datos |
| Entorno técnico | Equipos con Windows, celulares Android | Compatibilidad y versión móvil |

## 3. Técnicas aplicadas

| Técnica | Por qué se eligió | Participantes | Fecha |
|---|---|---|---|
| Entrevista semiestructurada | Permite profundizar con quienes conocen el proceso | 4 personas | 23 al 27 de noviembre de 2026 |
| Encuesta en línea | Llega a las cuatro sedes con poco esfuerzo | 62 de 250 empleados (25 %) | 30 de noviembre al 4 de diciembre de 2026 |
| Revisión documental | Aporta datos medibles y no solo opiniones | 100 solicitudes y 100 equipos | 1 al 7 de diciembre de 2026 |
| Observación directa | Revela lo que nadie menciona en la entrevista | 1 jornada de 4 horas | 3 de diciembre de 2026 |

---

## 4. Instrumento 1: guion de entrevista

**Objetivo:** entender el recorrido completo de una solicitud y del ciclo de vida de un equipo.
**Duración:** 40 minutos. **Entrevistador:** Integrante 1. **Registro:** Integrante 3.

**Apertura.** Presentación, propósito, permiso para tomar notas y aclaración de que no se evalúa a las personas.

| N.º | Pregunta | Dirigida a |
|---:|---|---|
| 1 | ¿Cómo se entera de que alguien necesita soporte? | TI |
| 2 | ¿Cómo decide qué atender primero? | TI |
| 3 | Cuénteme la última solicitud que se complicó. ¿Qué pasó? | Todos |
| 4 | ¿Cómo sabe quién tiene cada equipo y en qué estado está? | TI |
| 5 | ¿Qué informes le pide la gerencia y cuánto tarda en prepararlos? | Coordinación |
| 6 | Cuando reporta un problema, ¿cómo sabe en qué va? | Solicitantes |
| 7 | ¿Qué falla le impide trabajar por completo? | Solicitantes |
| 8 | ¿Desde qué dispositivo reportaría un problema? | Solicitantes |
| 9 | ¿Qué información no debería ver cualquier persona? | Todos |
| 10 | Si solo pudiera mejorar una cosa, ¿cuál sería? | Todos |

**Cierre.** Resumen de lo entendido, corrección por parte del entrevistado y agradecimiento.

### 4.1 Resultados

| Entrevistado | Lo más importante que dijo | Necesidad derivada |
|---|---|---|
| **Luisa Fernanda Cárdenas**, coordinadora de TI | Dedica cerca de 6 horas al mes a armar el informe de gerencia. No puede demostrar cuánto trabajo hace el equipo. Un equipo prestado se perdió porque nadie anotó la entrega | Tablero, exportación, movimientos de activos |
| **Camilo Ospina**, técnico | Atiende primero a quien más insiste. Repite varias veces por semana la misma explicación sobre la impresora | Prioridad objetiva, base de conocimiento |
| **Yesid Barrios**, jefe de bodega | Si falla la impresora de guías se detienen los camiones. En la bodega no tiene computador a la mano, solo el celular | Impacto y urgencia, versión móvil, foto adjunta |
| **Paola Rentería**, asistente comercial | Prefiere una respuesta de "lo resolvemos mañana" al silencio. Ha pedido lo mismo por tres canales | Estado visible, avisos, un solo canal |

### 4.2 Hallazgos de la observación

- En 4 horas el técnico recibió 11 interrupciones; 5 eran preguntas sobre el avance de algo ya reportado.
- Dos equipos tenían una placa distinta a la registrada en la hoja de cálculo.
- El técnico anotó tres solicitudes en papel.

---

## 5. Instrumento 2: encuesta

**Objetivo:** medir hábitos y expectativas de los solicitantes.
**Medio:** formulario en línea anónimo, 6 preguntas, 3 minutos.
**Respuestas:** 62 (Bogotá 30, Medellín 14, Cali 11 y Barranquilla 7).

**P1. ¿Por dónde pide soporte normalmente?**

| Opción | Respuestas | % |
|---|---:|---:|
| WhatsApp | 31 | 50 |
| Correo | 16 | 26 |
| Llamada | 10 | 16 |
| En persona | 5 | 8 |

**P2. ¿Sabe en qué va su solicitud después de hacerla?**

| Opción | Respuestas | % |
|---|---:|---:|
| Nunca | 28 | 45 |
| A veces | 23 | 37 |
| Siempre | 11 | 18 |

**P3. ¿Cuánto tarda la primera respuesta?** (los porcentajes suman 101 por redondeo)

| Opción | Respuestas | % |
|---|---:|---:|
| Menos de 2 horas | 9 | 15 |
| Entre 2 y 8 horas | 21 | 34 |
| Entre 1 y 2 días | 24 | 39 |
| Más de 2 días | 8 | 13 |

**P4. ¿Desde dónde preferiría reportar un problema?**

| Opción | Respuestas | % |
|---|---:|---:|
| Computador | 38 | 61 |
| Celular | 24 | 39 |

**P5. ¿Qué problemas tiene con más frecuencia?** (selección múltiple)

| Opción | Menciones |
|---|---:|
| Contraseñas y acceso a sistemas | 34 |
| Impresoras | 29 |
| Internet y red | 27 |
| Equipo lento | 22 |
| Programas | 18 |

**P6. ¿Qué tan importante es cada función?** (promedio de 1 a 5)

| Función | Promedio |
|---|---:|
| Ver el estado de mi solicitud | 4,7 |
| Adjuntar una foto | 4,4 |
| Usarlo desde el celular | 4,2 |
| Consultar guías para resolverlo yo mismo | 3,8 |
| Calificar la atención | 3,5 |

---

## 6. Resultados de la revisión documental

| Revisión | Resultado |
|---|---|
| Volumen mensual promedio (agosto a octubre de 2026) | 310 solicitudes |
| Solicitudes sin registro de cierre, muestra de 100 | 27 |
| Tiempo promedio hasta la primera respuesta | 9 horas hábiles |
| Equipos con placa, sede o responsable incorrectos, muestra de 100 | 18 |
| Columnas útiles en las hojas de inventario | placa, tipo, marca, modelo, serial, sede, responsable, fecha de compra, observaciones |
| Columnas ausentes | fin de garantía, estado e historial |

## 7. Análisis y decisiones

| Hallazgo | Decisión en el producto |
|---|---|
| La entrada está dispersa en cuatro canales | Un solo canal. El técnico puede registrar a nombre de quien llama |
| La prioridad depende de la insistencia | Dos preguntas simples calculan la prioridad |
| 45 % nunca sabe en qué va su solicitud | Línea de tiempo visible y avisos internos |
| 39 % prefiere el celular | Diseño que parte de la pantalla pequeña y aplicación Android |
| Preguntas repetidas sobre contraseñas e impresoras | Sugerencia de artículos al escribir el título |
| 18 % del inventario tiene errores | Etiqueta QR, movimientos obligatorios y revisión durante la migración |
| El informe mensual toma 6 horas | Tablero con filtros y exportación |
| Hay notas que no todos deben leer | Comentarios internos |
| Se verifica la identidad por teléfono preguntando datos personales | Se guardan documento y fecha de nacimiento, visibles solo para administradores |

## 8. Requisitos en conflicto y cómo se resolvieron

| Conflicto | Acuerdo |
|---|---|
| Los solicitantes quieren elegir la prioridad; los técnicos se oponen porque todo sería urgente | El solicitante responde sobre impacto y urgencia. El técnico puede corregir y queda registro |
| Coordinación quería avisos por correo; no hay servicio de correo disponible para aplicaciones | Avisos internos en esta versión |
| Gerencia pidió borrar equipos vendidos; la revisoría pidió conservarlos | Los activos se dan de baja y nunca se borran |

La coordinadora de TI revisó este documento el 14 de diciembre de 2026 y pidió dos ajustes, ya incorporados: registrar tickets a nombre de otra persona y poder editar los festivos.
