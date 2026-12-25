# Cierre, manuales y capacitación

> Setto · Versión 1.0 · 24 de diciembre de 2026

Reúne la estructura de los documentos que se escriben al final del proyecto, para que cada integrante guarde desde ya la información y las capturas necesarias.

## 1. Índice del manual técnico

**Dirigido a:** personal de TI. **Responsable:** Integrante 3, con aportes de todos. **Fecha:** 12 de mayo de 2027.

| N.º | Capítulo | Fuente |
|---:|---|---|
| 1 | Presentación, alcance y público | [Documento maestro](../../README.md) |
| 2 | Requisitos previos de instalación: hardware, software y red | [Infraestructura](01-infraestructura-y-despliegue.md) |
| 3 | Tecnologías y estándares | [Arquitectura](../03-diseno/03-arquitectura.md) y [Estándar de codificación](../07-ingenieria/02-estandar-codificacion.md) |
| 4 | Diagrama y descripción de casos de uso | [Casos de uso](../03-diseno/01-casos-uso-y-actividades.md) |
| 5 | Diagrama de clases | [Dominio y clases](../03-diseno/02-dominio-y-clases.md) |
| 6 | Modelo entidad relación | [Modelo de datos](../04-base-datos/01-modelo-datos.md) |
| 7 | Diccionario de datos | [Diccionario](../04-base-datos/02-diccionario-datos.md) |
| 8 | Diagrama de componentes y despliegue | [Arquitectura](../03-diseno/03-arquitectura.md) |
| 9 | Archivos de instalación: migraciones, semillas y contenedores | Repositorio |
| 10 | Instalación paso a paso, con capturas | Ejecución real del despliegue |
| 11 | Configuración y variables | [Infraestructura](01-infraestructura-y-despliegue.md#5-variables-de-producción) |
| 12 | Referencia de la API | [Contratos](../06-api/02-contratos-api.md) |
| 13 | Copias, restauración e incidentes | [Respaldo y continuidad](02-respaldo-y-continuidad.md) |
| 14 | Mantenimiento y soporte | [Mantenimiento](03-mantenimiento-y-soporte.md) |
| 15 | Problemas frecuentes y solución | Registro de *issues* |
| 16 | Licencias de terceros | Archivo generado |

## 2. Índice del manual de usuario

**Dirigido a:** los tres roles. **Responsable:** Integrante 2. **Fecha:** 12 de mayo de 2027.

| N.º | Capítulo | Contenido | Pantallas |
|---:|---|---|---|
| 1 | Conoce Setto | Para qué sirve y qué puedes hacer según tu rol | — |
| 2 | Cómo entrar | Registro, ingreso, contraseña y aplicación en el celular | P01, P02, P03 |
| 3 | Partes de la pantalla | Menú, barra, campana, filtros y estados | P04 |
| 4 | **Si necesitas ayuda** | Crear, seguir, comentar, calificar y reabrir | P05, P06, P07 |
| 5 | Tus equipos | Consultar y reportar | P08, P10 |
| 6 | Artículos y avisos | Buscar guías y leer avisos | P11, P12, P19 |
| 7 | **Si atiendes tickets** | Tomar, clasificar, pausar, resolver y nota interna | P05, P07 |
| 8 | Administrar activos | Registrar, mover, etiqueta QR y baja | P08, P09, P10 |
| 9 | Escribir artículos | Borrador, publicar y archivar | P13 |
| 10 | **Si coordinas** | Asignar, usuarios, tablero y exportar | P14, P15, P16 |
| 11 | Configuración | Catálogos, tiempos y festivos | P17 |
| 12 | Flujos de trabajo | El recorrido de un ticket y de un equipo, en dibujos | — |
| 13 | Preguntas frecuentes y mensajes de error | Qué significan y qué hacer | P20 |
| 14 | Contacto | Extensión 200 y horario | — |

**Formato de cada función:** qué logras, quién puede hacerlo, pasos numerados con captura, resultado y errores comunes. Las capturas usan datos de demostración.

---

## 3. Plan de capacitación

### 3.1 Sesiones

| Sesión | Grupo | Participantes | Fecha (2027) | Hora | Instructor |
|---|---|---:|---|---|---|
| A | Técnicos y administradora | 6 | 12 de mayo | 9:00 a 9:45 | Integrante 1 |
| B | Solicitantes de Bogotá, representantes por área | 25 | 13 de mayo | 9:00 a 9:45 | Integrante 2 |
| C | Solicitantes de Medellín, Cali y Barranquilla | 25 | 13 de mayo | 14:00 a 14:45 | Integrante 3 |

Los demás empleados reciben el video y una guía de una página. Los representantes resuelven dudas en su área.

### 3.2 Objetivos

| Grupo | Al terminar, la persona puede |
|---|---|
| Solicitantes | Registrarse, crear un ticket, seguirlo, calificarlo y ver sus equipos |
| Técnicos | Tomar, clasificar, pausar y resolver tickets, y mover un activo |
| Administradora | Lo anterior y además aprobar cuentas, asignar, configurar y exportar |

### 3.3 Video tutorial

| Escena | Duración | Contenido |
|---|---:|---|
| 1 | 0:30 | Qué cambia y por qué |
| 2 | 1:30 | Registro e ingreso |
| 3 | 2:00 | Crear un ticket con foto |
| 4 | 1:00 | Seguir, calificar y reabrir |
| 5 | 2:00 | Atender: tomar, pausar y resolver |
| 6 | 1:30 | Entregar un equipo con QR |
| 7 | 1:00 | Aprobar cuentas y leer el tablero |
| 8 | 0:30 | Dónde pedir ayuda |
| **Total** | **10:00** | |

La sesión de solicitantes usa las escenas 1 a 4 y 8. La de técnicos usa todas.

### 3.4 Guion para solicitantes (45 minutos)

| Minuto | Actividad | Qué dice o hace el instructor |
|---|---|---|
| 0 a 4 | Bienvenida | "Hoy van a aprender a pedir ayuda a TI sin tener que insistir. Todos vamos a crear un ticket de práctica" |
| 4 a 6 | Video, escena 1 | Pregunta: "¿A quién le ha pasado que pide algo y no sabe en qué va?" |
| 6 a 13 | Video, escena 2, y práctica | Cada persona se registra. Los representantes ya tienen su cuenta aprobada como alternativa |
| 13 a 26 | Video, escena 3, y práctica | Situación: "Tu impresora no funciona y tu área está detenida". Recorre los puestos y señala las dos preguntas |
| 26 a 34 | Video, escena 4, y práctica | Un técnico resuelve los tickets en vivo. Los asistentes califican uno |
| 34 a 38 | Celular | Instalar la aplicación o abrir la web y tomar una foto |
| 38 a 42 | Preguntas | Responde y anota las que no sepa |
| 42 a 45 | Cierre | Muestra la escena 8, entrega la guía y pide llenar la encuesta |

### 3.5 Guion para técnicos y administradora (45 minutos)

| Minuto | Actividad | Qué dice o hace el instructor |
|---|---|---|
| 0 a 3 | Bienvenida | "Ahora la prioridad la dice el sistema, no quien más insiste" |
| 3 a 7 | Video, escenas 1 a 4 en resumen | Lo que ve el solicitante |
| 7 a 20 | Video, escena 5, y práctica | Cada uno toma un ticket, lo pone en espera, lo retoma y lo resuelve. Explica el semáforo |
| 20 a 29 | Video, escena 6, y práctica | Entregar y devolver un portátil. Escanear una etiqueta |
| 29 a 37 | Video, escena 7, y práctica | La administradora aprueba una cuenta, reasigna y exporta. Los técnicos leen el tablero |
| 37 a 42 | Preguntas y casos difíciles | Reabrir, cancelar y equipo dado de baja |
| 42 a 45 | Cierre | Escena 8, canal de soporte y encuesta |

### 3.6 Lista previa

- [ ] Ambiente de ensayo con datos recién cargados.
- [ ] Cuentas de práctica para todos.
- [ ] Video descargado, por si falla internet.
- [ ] Guía de una página impresa.
- [ ] Lista de asistencia y acta.

### 3.7 Encuesta de la sesión

Calificación de 1 a 5: claridad, utilidad, tiempo suficiente, práctica y "me siento capaz de usarlo". Dos preguntas abiertas: qué faltó y qué fue lo más útil. Se considera satisfactoria con promedio de 4 o más.

---

## 4. Plantilla: acta de satisfacción de la capacitación

> **ACTA DE SATISFACCIÓN DE CAPACITACIÓN N.º ____**
> Setto · Distribuidora Altavela S.A.S.

| Campo | Contenido |
|---|---|
| Fecha y hora | ____ / ____ / ______ de ____ a ____ |
| Lugar o medio | |
| Sesión y grupo | |
| Capacitador | |
| Cantidad de asistentes | |

**Objetivos**

1. ______________________________________________
2. ______________________________________________

**Temas desarrollados**

| Tema | ¿Se cubrió? | Observación |
|---|:---:|---|
| | ☐ Sí ☐ No | |
| | ☐ Sí ☐ No | |
| | ☐ Sí ☐ No | |

**Material entregado:** ☐ Guía de una página ☐ Video ☐ Manual de usuario

**Resultado de la encuesta:** promedio ______ de 5, con ______ respuestas.

**Conclusiones y observaciones**

________________________________________________

**Compromisos pendientes**

| Compromiso | Responsable | Fecha |
|---|---|---|
| | | |

| Capacitador | Representante del grupo | Coordinación de TI |
|---|---|---|
| Nombre: | Nombre: | Nombre: |
| Firma: | Firma: | Firma: |

*Anexo: lista de asistencia con nombre, área, correo y firma.*

---

## 5. Plantilla: acta de entrega final

> **ACTA DE ENTREGA FINAL N.º ____**
> Proyecto Setto · Propuesta NT-2026-014

**Datos de quien recibe**

| Campo | Contenido |
|---|---|
| Empresa | Distribuidora Altavela S.A.S. |
| Nombre | |
| Cargo | |
| Documento | |
| Fecha y lugar | |

**Producto entregado**

| N.º | Elemento | Versión o ubicación | Recibido |
|---:|---|---|:---:|
| 1 | Aplicación web en producción | | ☐ |
| 2 | APK de Android y llave de firma | | ☐ |
| 3 | Código fuente en repositorio | | ☐ |
| 4 | Base de datos con activos migrados | | ☐ |
| 5 | Manual técnico | | ☐ |
| 6 | Manual de usuario | | ☐ |
| 7 | Video tutorial y guía | | ☐ |
| 8 | Informe final de pruebas | | ☐ |
| 9 | Accesos y secretos, entregados por medio seguro | | ☐ |
| 10 | Copia de seguridad inicial comprobada | | ☐ |
| 11 | 500 etiquetas QR | | ☐ |

**Cumplimiento de lo pactado**

| Compromiso | Valor acordado | Valor obtenido | ¿Cumple? |
|---|---|---|:---:|
| Requisitos funcionales | 25 | | ☐ |
| Casos de prueba aprobados | 98 % o más | | ☐ |
| Errores altos y medios abiertos | 0 | | ☐ |
| Tiempo de respuesta | 95 % en 800 ms o menos | | ☐ |
| Simulacro de restauración | 4 horas o menos | | ☐ |
| Usuarios capacitados | 56 | | ☐ |

**Errores conocidos y fecha de corrección**

| Código | Descripción | Severidad | Fecha |
|---|---|---|---|
| | | | |

**Garantía y soporte.** 12 meses desde la firma, según el [acuerdo de servicio](03-mantenimiento-y-soporte.md#7-acuerdo-de-servicio-del-soporte).

**Observaciones**

________________________________________________

Con la firma, el cliente declara que recibió y comprobó los elementos marcados.

| Recibe | Entrega | Testigo |
|---|---|---|
| Nombre: | Nombre: | Nombre: |
| Cargo: | Cargo: | Cargo: |
| Firma: | Firma: | Firma: |

---

## 6. Lista de cierre del proyecto

- [ ] Pruebas de aceptación aprobadas.
- [ ] Producto publicado y pruebas posteriores completas.
- [ ] Activos migrados y comprobados.
- [ ] Copia automática funcionando y restauración ensayada.
- [ ] Manuales, video y guía entregados.
- [ ] Tres sesiones realizadas, con actas firmadas.
- [ ] Accesos entregados y secretos cambiados.
- [ ] `docs/licencias-terceros.md` generado.
- [ ] Acta de entrega firmada.
- [ ] Retrospectiva final: qué repetir, qué evitar y qué aprendió cada uno.
