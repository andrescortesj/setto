# Verificación de calidad del diseño

> Setto · Versión 1.0 · 24 de diciembre de 2026

## 1. Resumen

Se revisaron 9 artefactos de diseño con 52 criterios. El resultado inicial fue de 45 criterios cumplidos y 7 incidencias, ninguna crítica. Las 7 se corrigieron antes de publicar la versión 1.0. **El diseño queda aprobado para iniciar la construcción.**

## 2. Objetivos

1. Confirmar que cada requisito tiene respaldo en datos, API y pantallas.
2. Encontrar contradicciones antes de programar.
3. Dejar listas de chequeo reutilizables para cambios futuros.

## 3. Metodología

| Paso | Descripción |
|---|---|
| 1. Selección | Artefactos que el equipo usará para programar |
| 2. Revisión cruzada | Cada artefacto lo revisa alguien distinto de su autor |
| 3. Calificación | Sí, No o No aplica en cada criterio |
| 4. Clasificación | Cada "No" se vuelve una incidencia con gravedad |
| 5. Corrección | El autor ajusta y el revisor confirma |
| 6. Decisión | Se aplica el criterio de aprobación |

### 3.1 Escala de incidencias

| Nivel | Significado | Plazo |
|---|---|---|
| **Crítica** | Impide construir o contradice un requisito esencial | Se corrige antes de continuar |
| **Mayor** | Causaría retrabajo en más de una capa | Antes de aprobar |
| **Menor** | Afecta la claridad o un caso poco frecuente | Antes de la iteración que lo usa |
| **Observación** | Sugerencia de mejora | A criterio del autor |

### 3.2 Criterios de aprobación

| Decisión | Condición |
|---|---|
| **Aprobado** | 95 % o más de criterios cumplidos, sin críticas ni mayores abiertas |
| **Aprobado con ajustes** | Entre 85 % y 94 %, sin críticas |
| **Rechazado** | Menos de 85 % o al menos una crítica abierta |

---

## 4. Listas de chequeo

La columna "Final" muestra el resultado después de las correcciones.

### 4.1 Requisitos y casos de uso

Revisor: Integrante 2

| N.º | Criterio | Inicial | Final |
|---:|---|:---:|:---:|
| 1 | Cada requisito funcional tiene actor, flujo, alternos y postcondición | Sí | Sí |
| 2 | Los requisitos no funcionales se pueden medir | Sí | Sí |
| 3 | Cada requisito tiene una historia con el mismo número | Sí | Sí |
| 4 | No hay dos requisitos que se contradigan | No | Sí |
| 5 | Los actores coinciden con los tres roles | Sí | Sí |
| 6 | La matriz de permisos cubre todas las acciones | Sí | Sí |

### 4.2 Reglas y flujos

Revisor: Integrante 3

| N.º | Criterio | Inicial | Final |
|---:|---|:---:|:---:|
| 7 | Cada regla tiene código único | Sí | Sí |
| 8 | Todos los estados tienen entrada y salida | Sí | Sí |
| 9 | Cada transición dice quién la ejecuta | Sí | Sí |
| 10 | Los cálculos tienen ejemplos verificables | No | Sí |
| 11 | Los diagramas tienen inicio, fin y todas las salidas | Sí | Sí |
| 12 | Se contemplan acciones simultáneas | No | Sí |

### 4.3 Dominio y clases

Revisor: Integrante 3

| N.º | Criterio | Inicial | Final |
|---:|---|:---:|:---:|
| 13 | Las clases del dominio aparecen en los requisitos | Sí | Sí |
| 14 | Las relaciones tienen cardinalidad | Sí | Sí |
| 15 | La herencia cumple "es un" | Sí | Sí |
| 16 | Cada clase de diseño tiene una responsabilidad | Sí | Sí |
| 17 | Los patrones están justificados | Sí | Sí |
| 18 | Las firmas de repositorios cubren todos los servicios | No | Sí |

### 4.4 Arquitectura

Revisor: Integrante 3

| N.º | Criterio | Inicial | Final |
|---:|---|:---:|:---:|
| 19 | Hay una sola opción por capa | Sí | Sí |
| 20 | Cada decisión tiene razón y alternativas | Sí | Sí |
| 21 | Las capas dependen en una sola dirección | Sí | Sí |
| 22 | La vista de despliegue indica nodos, puertos y volúmenes | Sí | Sí |
| 23 | Los requisitos no funcionales tienen respuesta de diseño | Sí | Sí |
| 24 | Los riesgos de seguridad tienen medida | Sí | Sí |

### 4.5 Base de datos

Revisor: Integrante 1

| N.º | Criterio | Inicial | Final |
|---:|---|:---:|:---:|
| 25 | Todas las tablas tienen clave primaria | Sí | Sí |
| 26 | Todas las relaciones tienen clave foránea | Sí | Sí |
| 27 | El modelo cumple 1FN, 2FN y 3FN | Sí | Sí |
| 28 | Cada columna tiene tipo, tamaño y obligatoriedad | Sí | Sí |
| 29 | Hay índices para los filtros frecuentes | Sí | Sí |
| 30 | Los datos personales están identificados | Sí | Sí |
| 31 | Las columnas usan español sin tildes ni `ñ` | Sí | Sí |

### 4.6 Contratos de API

Revisor: Integrante 2

| N.º | Criterio | Inicial | Final |
|---:|---|:---:|:---:|
| 32 | Cada requisito tiene al menos un punto de acceso | Sí | Sí |
| 33 | Todos indican método, ruta, rol y respuesta | Sí | Sí |
| 34 | Los campos coinciden con las columnas | Sí | Sí |
| 35 | Los errores tienen código y estado HTTP | Sí | Sí |
| 36 | Los listados tienen paginación y filtros | Sí | Sí |
| 37 | Ninguna respuesta expone datos sensibles | No | Sí |

### 4.7 Navegación

Revisor: Integrante 1

| N.º | Criterio | Inicial | Final |
|---:|---|:---:|:---:|
| 38 | Toda pantalla es alcanzable en 3 pasos o menos | Sí | Sí |
| 39 | El menú muestra solo lo permitido por rol | Sí | Sí |
| 40 | Hay mapa web y móvil | Sí | Sí |
| 41 | Existe pantalla para dirección inexistente | Sí | Sí |

### 4.8 Pantallas

Revisor: Integrante 1

| N.º | Criterio | Inicial | Final |
|---:|---|:---:|:---:|
| 42 | Cada pantalla tiene boceto, datos y acciones | Sí | Sí |
| 43 | Se describen estados de carga, vacío y error | Sí | Sí |
| 44 | Cada acción indica el punto de acceso que usa | No | Sí |
| 45 | Los componentes se repiten con el mismo nombre | Sí | Sí |
| 46 | Los formularios indican validaciones | Sí | Sí |
| 47 | Se adaptan a 360 píxeles | Sí | Sí |

### 4.9 Identidad y accesibilidad

Revisor: Integrante 3

| N.º | Criterio | Inicial | Final |
|---:|---|:---:|:---:|
| 48 | La paleta tiene máximo 3 colores principales | Sí | Sí |
| 49 | Los textos cumplen contraste de 4,5 a 1 | No | Sí |
| 50 | El color nunca es la única señal | Sí | Sí |
| 51 | Todo se puede usar con teclado | Sí | Sí |
| 52 | Los mensajes dicen qué pasó y qué hacer | Sí | Sí |

---

## 5. Resultados

| Artefacto | Criterios | Cumplidos al inicio | Incidencias | Final |
|---|---:|---:|---:|---:|
| Requisitos y casos de uso | 6 | 5 | 1 | 100 % |
| Reglas y flujos | 6 | 4 | 2 | 100 % |
| Dominio y clases | 6 | 5 | 1 | 100 % |
| Arquitectura | 6 | 6 | 0 | 100 % |
| Base de datos | 7 | 7 | 0 | 100 % |
| Contratos de API | 6 | 5 | 1 | 100 % |
| Navegación | 4 | 4 | 0 | 100 % |
| Pantallas | 6 | 5 | 1 | 100 % |
| Identidad y accesibilidad | 5 | 4 | 1 | 100 % |
| **Total** | **52** | **45** | **7** | **100 %** |

El cumplimiento inicial fue de 86,5 %, equivalente a "aprobado con ajustes". Después de las correcciones pasó a "aprobado".

### 5.1 Incidencias

| Código | Criterio | Gravedad | Hallazgo | Corrección |
|---|---:|---|---|---|
| INC-01 | 4 | Mayor | Un requisito permitía al técnico cancelar y la matriz no | Solo cancelan el solicitante y el administrador (RN-28) |
| INC-02 | 10 | Menor | El cálculo de horas hábiles no tenía ejemplos | Se agregaron 7 ejemplos con festivo y fin de semana |
| INC-03 | 12 | Mayor | Dos técnicos podían tomar el mismo ticket | Actualización condicionada al estado abierto |
| INC-04 | 18 | Menor | Faltaba contar equipos por responsable | Se agregó `contarPorResponsable` |
| INC-05 | 37 | Mayor | La lista de usuarios mostraba el documento a los técnicos | Los técnicos reciben solo datos básicos (RN-26) |
| INC-06 | 44 | Menor | Cinco pantallas no indicaban su punto de acceso | Se completó la especificación |
| INC-07 | 49 | Mayor | Texto blanco sobre ámbar con contraste de 2,15 | Sobre ámbar solo se usa texto oscuro, con contraste de 6,83 |

## 6. Conclusiones

- Las incidencias mayores aparecieron en permisos y acciones simultáneas. Esos puntos tendrán prueba automática obligatoria.
- Separar los contratos permitió encontrar errores al comparar documentos, sin escribir código.
- Todo cambio posterior de diseño repite la lista del artefacto afectado y sube la versión del documento.

## 7. Aprobación

| Nombre | Rol | Decisión | Fecha |
|---|---|---|---|
| Integrante 1 | Líder técnico | Aprobado | 24 de diciembre de 2026 |
| Integrante 2 | Interfaz | Aprobado | 24 de diciembre de 2026 |
| Integrante 3 | Datos y calidad | Aprobado | 24 de diciembre de 2026 |
