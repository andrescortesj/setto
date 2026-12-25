# Metodología de desarrollo

> Setto · Versión 1.0 · 24 de diciembre de 2026

## 1. Decisión

Se usa **Scrum adaptado a tres personas**, con iteraciones de dos semanas y un tablero visual en GitHub Projects.

## 2. Filtros de decisión

| Filtro | Situación del proyecto | Qué favorece |
|---|---|---|
| **Tamaño** | 3 personas, 112 puntos, 16 semanas efectivas | Un marco liviano |
| **Realimentación del cliente** | La coordinadora de TI puede revisar cada dos semanas | Entregas cortas y frecuentes |
| **Madurez de la tecnología** | Herramientas estables y bien documentadas, pero nuevas para el equipo | Avanzar por partes pequeñas y ajustar |
| **Claridad de requisitos** | Alcance claro, detalles de pantalla por ajustar | Alcance fijo con refinamiento por iteración |
| **Experiencia del equipo** | Primer proyecto completo | Rutina simple, pocos papeles y revisión constante |

### 2.1 Alternativas comparadas

Calificación de 1 (no conviene) a 5 (conviene mucho).

| Criterio | Scrum | Kanban | XP | Cascada | RUP |
|---|---:|---:|---:|---:|---:|
| Se adapta a 3 personas | 4 | 5 | 4 | 3 | 1 |
| Realimentación frecuente | 5 | 4 | 5 | 1 | 3 |
| Da un ritmo a principiantes | 5 | 2 | 3 | 4 | 2 |
| Poca carga de documentos | 4 | 5 | 5 | 1 | 1 |
| Permite planear fechas | 4 | 2 | 3 | 5 | 4 |
| **Total** | **22** | **18** | **20** | **14** | **11** |

Scrum gana porque da un ritmo claro y revisiones programadas. Kanban exige más disciplina propia. XP requiere prácticas técnicas que el equipo apenas empieza a aprender, aunque se adoptan dos de ellas: revisión de código entre compañeros e integración continua. Cascada mostraría el producto demasiado tarde y RUP está pensado para equipos grandes.

## 3. Principios que se aplican

1. Entregar algo que funcione al final de cada iteración.
2. Mostrar pronto y corregir barato.
3. Hacer visible el trabajo y los bloqueos.
4. Preferir lo simple que se entiende a lo sofisticado que no se puede mantener.

## 4. Responsabilidades

| Responsabilidad | Persona | Qué implica |
|---|---|---|
| Dueña del producto | Luisa Fernanda Cárdenas (cliente) | Prioriza historias y acepta resultados |
| Facilitador | Integrante 1 | Cuida el ritmo, retira bloqueos y representa al equipo |
| Equipo de desarrollo | Integrantes 1, 2 y 3 | Construyen, prueban y documentan |

El Integrante 1 facilita y también desarrolla. Esto es viable en un equipo de tres y se compensa al rotar la conducción de la reunión de seguimiento cada semana.

## 5. Eventos

| Evento | Cuándo | Duración máxima | Resultado |
|---|---|---|---|
| Planeación | Primer lunes de la iteración | 90 min | Historias elegidas, contratos congelados y tareas repartidas |
| Seguimiento | Lunes, miércoles y viernes | 15 min | Qué terminé, qué sigue y qué me bloquea |
| Punto de integración | Miércoles de la segunda semana | 60 min | Las tres capas funcionan juntas en la rama `desarrollo` |
| Revisión con el cliente | Segundo viernes | 45 min | Demostración y ajustes acordados |
| Retrospectiva | Segundo viernes, después de la revisión | 30 min | Una mejora concreta para la siguiente iteración |

Si el lunes o el viernes es festivo, el evento pasa al día hábil más cercano.

## 6. Iteraciones

| Iteración | Fechas (2027) | Objetivo | Historias | Puntos |
|---|---|---|---|---:|
| 0 | 18 al 29 de enero | Preparar entorno, esqueleto y base de datos | Ninguna | 0 |
| 1 | 1 al 12 de febrero | Entrar al sistema y administrar usuarios | HU-01 a HU-04 | 18 |
| 2 | 15 al 26 de febrero | Crear y consultar tickets | HU-05 a HU-07 | 18 |
| 3 | 1 al 12 de marzo | Atender tickets | HU-08 a HU-11 | 18 |
| 4 | 15 al 19 de marzo y 29 de marzo al 2 de abril | Cerrar el ciclo con SLA y artículos | HU-12, HU-13, HU-14 y HU-19 | 19 |
| 5 | 5 al 16 de abril | Inventario y configuración | HU-15 a HU-18 y HU-21 | 20 |
| 6 | 19 al 30 de abril | Reportes, avisos y móvil | HU-20, HU-22 a HU-25 | 19 |
| 7 | 3 al 14 de mayo | Estabilizar, desplegar, capacitar y entregar | Ninguna nueva | 0 |

La semana del 22 al 26 de marzo es receso por Semana Santa. El total es de 112 puntos en seis iteraciones de construcción, con una velocidad prevista de 18 a 20 puntos.

## 7. Estimación

Se usan puntos con la serie 1, 2, 3, 5 y 8. La referencia es la historia **HU-18 Consultar mis equipos**, que vale 2. Una historia de más de 8 puntos se divide. Los tres integrantes votan a la vez y conversan cuando hay más de un salto de diferencia.

## 8. Flujo de trabajo

```mermaid
flowchart LR
    A[Por hacer] --> B[En curso]
    B --> C[En revisión]
    C --> D[En prueba]
    D --> E[Terminado]
    C -- "Requiere cambios" --> B
    D -- "Falla" --> B
```

- Cada integrante tiene como máximo **dos** tarjetas en curso.
- Una tarjeta bloqueada por más de un día se menciona en el siguiente seguimiento.
- Etiquetas: `servidor`, `interfaz`, `datos`, `error`, `documento`, `bloqueada` e `idea-futura`.

## 9. Definición de listo para empezar

- La historia tiene criterios de aceptación claros.
- El contrato de API que usa está escrito.
- La pantalla está descrita.
- Tiene puntos y no depende de algo sin terminar, o hay datos simulados para avanzar.

## 10. Definición de terminado

- Cumple todos los criterios de aceptación.
- El código sigue el estándar y pasa ESLint.
- Las pruebas automáticas pasan en GitHub Actions.
- Un compañero revisó y aprobó el cambio.
- Funciona en computador y en una pantalla de 360 píxeles de ancho.
- La documentación afectada quedó actualizada.
- Está integrada en la rama `desarrollo`.

## 11. Herramientas

| Necesidad | Herramienta |
|---|---|
| Tablero e historias | GitHub Projects e Issues |
| Código y revisión | GitHub |
| Diagramas | Mermaid dentro de los documentos |
| Comunicación diaria | Grupo de mensajería del equipo |
| Reuniones | Videollamada con pantalla compartida |

### 11.1 Configuración del gestor de requisitos

Cada historia es un *issue* con el título `HU-05 Crear un ticket`. En el tablero se crean estos campos:

| Campo | Tipo | Valores |
|---|---|---|
| Estado | Selección | Los cinco del flujo de trabajo |
| Iteración | Iteración | 0 a 7, de dos semanas |
| Puntos | Número | 1, 2, 3, 5 u 8 |
| Prioridad | Número | 1 a 25 |
| Capa | Selección | Servidor, Interfaz o Datos |

## 12. Medición

| Medida | Para qué sirve | Señal de alerta |
|---|---|---|
| Puntos terminados por iteración | Ajustar la planeación | Menos de 14 en una iteración |
| Tarjetas devueltas de prueba | Ver la calidad | Más de 3 por iteración |
| Tiempo en revisión | Evitar bloqueos | Más de 2 días hábiles |

Si se activa una alerta dos veces seguidas, se reduce alcance empezando por las historias de menor prioridad: HU-25, HU-24 y HU-20.
