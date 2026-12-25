# Plan de trabajo del equipo

> Setto · Versión 1.0 · 24 de diciembre de 2026

## 1. Los tres roles

| | Rol 1. Servidor y reglas | Rol 2. Interfaz y experiencia | Rol 3. Datos, calidad y operación |
|---|---|---|---|
| **Persona** | Integrante 1 | Integrante 2 | Integrante 3 |
| **Punto de partida** | POO y lógica básica | Algoritmos básicos | Algoritmos básicos |
| **Pregunta que responde** | ¿Qué está permitido y qué pasa después? | ¿Cómo lo ve y lo usa la persona? | ¿Dónde se guarda, funciona bien y sigue disponible? |
| **Carpetas propias** | `servidor/`, menos `repositorios/` | `cliente/` | `base-datos/`, `servidor/src/repositorios/`, `pruebas/` e `infraestructura/` |
| **Lenguaje** | JavaScript | JavaScript, HTML y CSS | JavaScript y SQL |
| **Función adicional** | Líder técnico y facilitador | Voz del usuario y capacitación | Calidad y publicación |
| **Horas** | 300 | 300 | 300 |
| **Contexto para la IA** | [rol-1-servidor.md](rol-1-servidor.md) | [rol-2-interfaz.md](rol-2-interfaz.md) | [rol-3-datos-calidad.md](rol-3-datos-calidad.md) |

### 1.1 Por qué este reparto

- El **Rol 1** concentra clases y reglas, donde la base en POO ayuda más.
- El **Rol 2** ve resultados desde el primer día. Es la forma más motivadora de aprender, y la dificultad crece poco a poco: primero mostrar, luego formularios y después acciones.
- El **Rol 3** trabaja con piezas pequeñas y repetidas: una tabla, una consulta, una prueba. El SQL se lee casi como una frase y los repositorios siguen siempre el mismo molde.
- **Las tres capas se comunican por contratos escritos.** Nadie necesita leer el código de otro para avanzar.

### 1.2 Si el Integrante 1 asume más programación

Es posible que ocurra. Para que no afecte la separación:

1. Trabaja en la carpeta del otro rol **con el documento de ese rol**, en una conversación de IA distinta.
2. El dueño del rol revisa el cambio y lo explica en la revisión con el cliente.
3. Se compensa con tareas de documentación, pruebas manuales, manuales o video.
4. Si pasa dos iteraciones seguidas, se ajusta el reparto en la retrospectiva.

---

## 2. Horas por etapa

| Etapa | Rol 1 | Rol 2 | Rol 3 | Total |
|---|---:|---:|---:|---:|
| Análisis y diseño (23 de noviembre al 24 de diciembre de 2026) | 60 | 60 | 60 | 180 |
| Iteración 0. Preparación | 30 | 30 | 30 | 90 |
| Iteraciones 1 a 6. Construcción | 180 | 180 | 180 | 540 |
| Iteración 7. Entrega | 30 | 30 | 30 | 90 |
| **Total** | **300** | **300** | **300** | **900** |

La dedicación es de 15 horas semanales por persona. Las horas incluyen aprendizaje, reuniones y revisión.

---

## 3. Análisis y diseño

| Rol 1 | h | Rol 2 | h | Rol 3 | h |
|---|---:|---|---:|---|---:|
| Entrevistas | 10 | Encuesta y tabulación | 8 | Observación y revisión documental | 8 |
| Requisitos y reglas | 18 | Historias de usuario | 12 | Modelo de datos y diccionario | 22 |
| Arquitectura, clases y API | 18 | Identidad visual | 10 | Plan y casos de prueba | 12 |
| Propuesta y licencias | 10 | Navegación y pantallas | 24 | Despliegue, copias y mantenimiento | 14 |
| Coordinación y revisión | 4 | Revisión cruzada | 6 | Revisión cruzada | 4 |
| **Total** | **60** | **Total** | **60** | **Total** | **60** |

**Resultado:** los documentos de este repositorio.

---

## 4. Desarrollo por iteración

Las historias completas están en [Historias de usuario](../02-requisitos/02-historias-usuario.md). "Reuniones" incluye planeación, seguimiento, revisión y retrospectiva.

### Iteración 0. Preparación (18 al 29 de enero)

| Rol 1 | h | Rol 2 | h | Rol 3 | h |
|---|---:|---|---:|---|---:|
| Repositorio y reglas de GitHub | 4 | Práctica guiada de React | 8 | MySQL y las 5 migraciones | 9 |
| Esqueleto del servidor, errores e intermediarios | 14 | Esqueleto, tema y plantillas | 9 | Semillas de configuración y demostración | 5 |
| Integración continua | 6 | Primeros componentes comunes | 6 | Vitest, Playwright y Postman | 10 |
| Apoyo en instalación | 4 | Validación con prototipos | 3 | Validación con prototipos | 3 |
| Reuniones | 2 | Instalación y reuniones | 4 | Reuniones | 3 |
| **Total** | **30** | | **30** | | **30** |

**Entregable:** una pantalla muestra "Base de datos conectada" en los tres equipos.

### Iteración 1. Acceso y usuarios (1 al 12 de febrero) · HU-01 a HU-04

| Rol 1 | h | Rol 2 | h | Rol 3 | h |
|---|---:|---|---:|---|---:|
| Servicios de autenticación, usuarios y registro de avisos | 14 | P01, P02, P03, P15, P16, P18 y P20 | 18 | `RepositorioBase`, usuarios, catálogos de lectura, conteos de equipos y tickets, e inserción de avisos | 12 |
| Rutas, validaciones y controladores 1 a 13 y 36 | 8 | Servicio de API y sesión | 5 | Pruebas de integración y Postman | 7 |
| Pruebas unitarias | 5 | Pruebas de componentes | 4 | Pruebas de la iteración | 8 |
| Reuniones y revisión | 3 | Reuniones y revisión | 3 | Reuniones y revisión | 3 |
| **Total** | **30** | | **30** | | **30** |

**Entregable:** una persona se registra, la administradora la aprueba y puede entrar.

### Iteración 2. Crear y consultar tickets (15 al 26 de febrero) · HU-05 a HU-07

| Rol 1 | h | Rol 2 | h | Rol 3 | h |
|---|---:|---|---:|---|---:|
| `ServicioSla`: prioridad y horas hábiles | 9 | P05, P06 y P07 de consulta | 22 | Repositorios de tickets, historial, prioridades, festivos y lista de activos | 14 |
| Crear, listar y detallar tickets. Lista de activos | 12 | Pruebas de componentes | 5 | Integración y Postman | 5 |
| Pruebas unitarias | 6 | Reuniones y revisión | 3 | Pruebas de la iteración | 8 |
| Reuniones y revisión | 3 | | | Reuniones y revisión | 3 |
| **Total** | **30** | | **30** | | **30** |

**Entregable:** un ticket creado muestra prioridad y fechas correctas.

### Iteración 3. Atender tickets (1 al 12 de marzo) · HU-08 a HU-11

| Rol 1 | h | Rol 2 | h | Rol 3 | h |
|---|---:|---|---:|---|---:|
| Asignación, estados y clasificación | 12 | Acciones y ventanas de P07 | 15 | Repositorios de comentarios, adjuntos, carga y toma simultánea | 9 |
| Comentarios y adjuntos | 9 | Cargador de archivos | 4 | Máquina virtual y contenedores de ensayo | 10 |
| Pruebas unitarias | 6 | P04 por rol | 5 | Pruebas de la iteración | 8 |
| Reuniones y revisión | 3 | Pruebas de componentes | 3 | Reuniones y revisión | 3 |
| | | Reuniones y revisión | 3 | | |
| **Total** | **30** | | **30** | | **30** |

**Entregable:** un técnico toma y atiende un ticket con comentarios y fotos, en el ambiente de ensayo.

### Iteración 4. Cerrar el ciclo (15 al 19 de marzo y 29 de marzo al 2 de abril) · HU-12, HU-13, HU-14 y HU-19

| Rol 1 | h | Rol 2 | h | Rol 3 | h |
|---|---:|---|---:|---|---:|
| Solución, cierre, reapertura y tarea horaria | 10 | Calificar y reabrir | 6 | Repositorio de artículos | 5 |
| Pausas y semáforo | 8 | Semáforo y orden | 6 | Consulta de resueltos e índices | 4 |
| Artículos | 4 | P11, P12 y P13 | 10 | Copia y restauración automáticas | 10 |
| Pruebas unitarias | 5 | Pruebas de componentes | 5 | Pruebas de la iteración | 8 |
| Reuniones y revisión | 3 | Reuniones y revisión | 3 | Reuniones y revisión | 3 |
| **Total** | **30** | | **30** | | **30** |

**Entregable:** demostración del ciclo completo. Es el hito del segundo pago.

### Iteración 5. Inventario y configuración (5 al 16 de abril) · HU-15 a HU-18 y HU-21

| Rol 1 | h | Rol 2 | h | Rol 3 | h |
|---|---:|---|---:|---|---:|
| Activos y movimientos | 14 | P08, P09, P10 y QR | 14 | Repositorios de activos, movimientos y catálogos | 9 |
| Catálogos, prioridades y festivos | 8 | P17 | 9 | Importador de activos | 6 |
| Pruebas unitarias | 5 | Pruebas de componentes | 4 | Recorridos E2E 1 a 4 | 4 |
| Reuniones y revisión | 3 | Reuniones y revisión | 3 | Pruebas de la iteración | 8 |
| | | | | Reuniones y revisión | 3 |
| **Total** | **30** | | **30** | | **30** |

**Entregable:** un equipo se registra, se entrega y se consulta al escanear su etiqueta.

### Iteración 6. Reportes, avisos y móvil (19 al 30 de abril) · HU-20, HU-22 a HU-25

| Rol 1 | h | Rol 2 | h | Rol 3 | h |
|---|---:|---|---:|---|---:|
| Consulta de avisos | 8 | P14, P19 y sugerencias | 14 | Repositorios de avisos y reportes | 11 |
| Reportes y CSV | 9 | Capacitor y APK | 10 | Generador de volumen | 3 |
| Revisión de seguridad | 5 | Pruebas de componentes | 3 | Recorridos E2E 5 y 6 | 5 |
| Pruebas unitarias | 5 | Reuniones y revisión | 3 | Pruebas de la iteración | 8 |
| Reuniones y revisión | 3 | | | Reuniones y revisión | 3 |
| **Total** | **30** | | **30** | | **30** |

**Entregable:** todas las historias terminadas y APK instalado en un celular.

### Iteración 7. Entrega (3 al 14 de mayo)

| Rol 1 | h | Rol 2 | h | Rol 3 | h |
|---|---:|---|---:|---|---:|
| Correcciones del servidor | 10 | Correcciones de interfaz | 7 | Regresión y rendimiento | 6 |
| Regresión | 6 | Regresión | 6 | Publicación en producción | 6 |
| Seguridad | 4 | Accesibilidad | 4 | Migración de activos | 4 |
| Apoyo en publicación | 3 | Manual de usuario | 6 | Manual técnico | 4 |
| Capacitación A | 3 | Video y capacitación B | 5 | Informe final de pruebas | 4 |
| Aportes al manual técnico | 2 | Aceptación | 2 | Prueba posterior | 3 |
| Aceptación | 2 | | | Aceptación | 2 |
| | | | | Capacitación C | 1 |
| **Total** | **30** | | **30** | | **30** |

**Entregable:** producto en producción y acta de entrega firmada. El lunes 10 de mayo es festivo.

---

## 5. Orden y dependencias

### 5.1 Dentro de una iteración

```mermaid
gantt
    title Ritmo de una iteración de dos semanas (ejemplo, iteración 2)
    dateFormat YYYY-MM-DD
    axisFormat %d/%m
    section Todos
    Planeación y contrato congelado :milestone, m1, 2027-02-15, 0d
    Punto de integración :milestone, m2, 2027-02-24, 0d
    Revisión con el cliente :milestone, m3, 2027-02-26, 0d
    section Rol 3
    Repositorios y pruebas de consulta :a1, 2027-02-15, 4d
    Integración y Postman :a2, 2027-02-19, 5d
    Pruebas de la iteración :a3, 2027-02-24, 3d
    section Rol 1
    Servicios con repositorios simulados :b1, 2027-02-15, 4d
    Rutas y conexión real :b2, 2027-02-19, 5d
    Correcciones :b3, 2027-02-24, 3d
    section Rol 2
    Pantallas con datos simulados :c1, 2027-02-15, 7d
    Conexión con la API :c2, 2027-02-22, 2d
    Correcciones :c3, 2027-02-24, 3d
```

### 5.2 Entre iteraciones

```mermaid
flowchart LR
    I0[0 Preparación] --> I1[1 Acceso] --> I2[2 Crear tickets] --> I3[3 Atender] --> I4[4 Cerrar y SLA]
    I1 --> I5[5 Inventario]
    I4 --> I6[6 Reportes, avisos y móvil]
    I5 --> I6 --> I7[7 Entrega]
```

El registro y los movimientos de inventario dependen solo de usuarios. La lista de activos se adelanta a la iteración 2, porque el ticket permite elegir un equipo; mientras tanto se usan los 8 activos de la semilla. Si los tickets se atrasan, los roles 2 y 3 pueden adelantar la iteración 5.

### 5.3 Quién entrega qué a quién

| De | Para | Qué | Cuándo |
|---|---|---|---|
| Todos | Todos | Contrato de API y firmas de repositorio confirmados | Lunes, día 1 |
| Rol 3 | Rol 1 | Repositorios con sus pruebas | Jueves, día 4 |
| Rol 1 | Rol 2 | Puntos de acceso en `desarrollo` | Martes, día 7 |
| Rol 2 | Rol 3 | Pantallas conectadas | Miércoles, día 8 |
| Rol 3 | Todos | Resultados y errores | Jueves, día 9 |
| Todos | Cliente | Demostración | Viernes, día 10 |

## 6. Cómo evitar bloqueos

| Técnica | Quién | Cómo funciona |
|---|---|---|
| **Contrato primero** | Todos | Se escribe y aprueba antes de programar |
| **Datos simulados** | Rol 2 | `cliente/src/datos-simulados/` tiene respuestas copiadas del contrato. Una variable elige entre simulado y real |
| **Repositorios simulados** | Rol 1 | Objetos en memoria con las mismas firmas. También sirven para las pruebas unitarias |
| **Semilla completa** | Rol 3 | Hay un ejemplo de cada estado desde la iteración 0 |
| **Carpetas con dueño** | Todos | Menos conflictos en Git |
| **Regla de las dos horas** | Todos | Si alguien lleva dos horas atascado, escribe al grupo con lo que intentó |

## 7. Puntos de sincronización

| Momento | Pregunta | Si la respuesta es no |
|---|---|---|
| Lunes, día 1 | ¿Entendemos todos el contrato? | No se empieza a programar |
| Viernes, día 5 | ¿Los repositorios responden? | El Rol 1 sigue con simulados y ayuda una hora |
| Miércoles, día 8 | ¿Funciona de punta a punta? | Se detiene lo nuevo y se integra entre todos |
| Viernes, día 10 | ¿El cliente lo acepta? | Se registra el ajuste con prioridad |

## 8. Documentos y tareas compartidas

| Actividad | Rol 1 | Rol 2 | Rol 3 |
|---|---|---|---|
| Documentos que mantiene | Requisitos, reglas, arquitectura, API, propuesta | Historias, interfaz, validación de prototipos | Base de datos, pruebas, operación |
| Pruebas que escribe | Unitarias del servidor | De componentes y accesibilidad | Integración, API, E2E y rendimiento |
| Revisa el código de | Rol 2 y Rol 3 (repositorios) | Rol 3 (pruebas e infraestructura) | Rol 1, y Rol 2 en lo visual |
| Despliegue | Acompaña y decide marcha atrás | Compila y firma el APK | Publica y comprueba |
| Manuales | Capítulos de arquitectura y API | Manual de usuario | Manual técnico |
| Capacitación | Técnicos y administradora | Solicitantes de Bogotá y video | Solicitantes de otras sedes |

Cada integrante presenta en la revisión con el cliente lo que construyó. Así los tres conocen y pueden explicar el producto.

## 9. Matriz de responsabilidades

**R** realiza · **A** aprueba · **C** aporta · **I** se entera

| Actividad | Rol 1 | Rol 2 | Rol 3 | Cliente |
|---|:---:|:---:|:---:|:---:|
| Prioridad de historias | C | C | C | A |
| Contrato de API | R, A | C | C | I |
| Esquema de base de datos | A | I | R | I |
| Reglas de negocio en código | R | I | A | I |
| Pantallas | A | R | C | C |
| Pruebas de la iteración | C | C | R, A | I |
| Publicación | A | C | R | I |
| Aceptación final | C | C | C | A |

## 10. Riesgos del equipo

| Riesgo | Prob. | Imp. | Prevención | Plan si ocurre |
|---|---|---|---|---|
| El aprendizaje toma más de lo previsto | Alta | Alto | Iteración 0 con práctica guiada y ejemplos pequeños | Retirar HU-25, HU-24 y HU-20, en ese orden |
| El Integrante 1 se sobrecarga | Alta | Alto | Horas iguales y máximo dos tarjetas en curso | Pasar rutas y controladores simples al Rol 3 |
| Un integrante no está disponible | Media | Alto | Documentos de rol autocontenidos y revisión cruzada | Los otros dos se reparten su lista. Se retiran historias deseables |
| Código de IA que nadie entiende | Alta | Alto | Regla de poder explicarlo en la revisión | Se rechaza y se rehace en partes más pequeñas |
| Integración tardía | Media | Alto | Punto de integración obligatorio | Un día completo solo para integrar |
| Conflictos en Git | Media | Medio | Carpetas con dueño y ramas cortas | Resolver entre los dos autores |
| Crece el alcance | Media | Alto | Regla de cambio del documento maestro | La dueña del producto elige qué sale |
| Diferencias en el equipo | Baja | Medio | Retrospectiva cada dos semanas | Decide el dueño del rol. Si afecta a todos, se vota |

## 11. Seguimiento del reparto

Al cerrar cada iteración se completa:

| Integrante | Horas previstas | Horas reales | Tarjetas terminadas | Ajuste |
|---|---:|---:|---:|---|
| Integrante 1 | 30 | | | |
| Integrante 2 | 30 | | | |
| Integrante 3 | 30 | | | |

Si alguien supera en más de 8 horas a otro, se mueven tareas en la siguiente planeación.
