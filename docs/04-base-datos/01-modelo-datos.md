# Modelo de datos

> Setto · MySQL 8.4 LTS · Versión 1.0 · 24 de diciembre de 2026

El detalle de cada columna está en el [Diccionario de datos](02-diccionario-datos.md). Este documento explica cómo se llegó a esas tablas.

## 1. Por qué una base de datos relacional

Un ticket pertenece a una persona, afecta un equipo, tiene una prioridad y acumula comentarios. Esas relaciones deben ser siempre ciertas: no puede existir un comentario sin ticket. Una base de datos relacional lo garantiza con claves foráneas y transacciones.

---

## 2. Modelo conceptual

Muestra entidades y relaciones del negocio, sin detalles técnicos.

```mermaid
erDiagram
    USUARIO }o--|| ROL : "tiene"
    USUARIO }o--|| SEDE : "trabaja en"
    USUARIO }o--|| AREA : "pertenece a"
    USUARIO ||--o{ TICKET : "solicita"
    USUARIO |o--o{ TICKET : "atiende"
    TICKET }o--|| CATEGORIA : "se clasifica en"
    TICKET }o--|| PRIORIDAD : "recibe"
    TICKET }o--o| ACTIVO : "afecta"
    TICKET ||--o{ COMENTARIO : "acumula"
    TICKET ||--o{ ADJUNTO : "incluye"
    TICKET ||--|{ CAMBIO_TICKET : "registra"
    ACTIVO }o--|| TIPO_ACTIVO : "es de"
    ACTIVO }o--|| SEDE : "está en"
    USUARIO |o--o{ ACTIVO : "tiene a cargo"
    ACTIVO ||--|{ MOVIMIENTO : "registra"
    ARTICULO }o--|| CATEGORIA : "trata de"
    USUARIO ||--o{ ARTICULO : "escribe"
    USUARIO ||--o{ NOTIFICACION : "recibe"
    TICKET |o--o{ NOTIFICACION : "origina"
    FESTIVO {
        fecha dia
    }
```

`FESTIVO` no se relaciona con otras entidades. Es un calendario que consulta el cálculo de horas hábiles.

| Símbolo | Significado |
|---|---|
| `\|\|` | Exactamente uno |
| `o\|` | Cero o uno |
| `o{` | Cero o muchos |
| `\|{` | Uno o muchos |

### 2.1 Relaciones y cardinalidad

| Relación | Cardinalidad | En palabras |
|---|---|---|
| Usuario solicita Ticket | 1 a N | Un ticket tiene un solo solicitante |
| Usuario atiende Ticket | 0..1 a N | Un ticket recién creado no tiene técnico |
| Ticket afecta Activo | N a 0..1 | Hay tickets sin equipo, como un cambio de contraseña |
| Usuario tiene a cargo Activo | 0..1 a N | Un equipo tiene un responsable o ninguno |
| Ticket acumula Comentario | 1 a N | El comentario no existe sin ticket |
| Activo registra Movimiento | 1 a N | Siempre hay al menos el de registro |

---

## 3. Modelo lógico y normalización

### 3.1 Punto de partida

La hoja de cálculo que usa hoy el área de TI mezcla todo en una fila:

| solicitud | persona | correo | sede | ciudad | equipos | técnico | notas |
|---|---|---|---|---|---|---|---|
| 58 | Paola Rentería | paola.renteria@… | Medellín | Medellín | ALT-PCE-0031, ALT-IMP-0007 | Camilo | "revisado"; "falta tóner" |
| 59 | Paola Rentería | paola.renteria@… | Medellin | Medellín | ALT-PCE-0031 | Camilo | "listo" |

Problemas: varias cosas en una celda, datos repetidos y una sede escrita de dos formas.

### 3.2 Primera forma normal (1FN)

**Regla:** cada celda tiene un solo valor y cada fila se identifica de forma única.

- `equipos` y `notas` tienen varios valores.
- Las notas pasan a la tabla `comentarios`, una fila por nota.
- Cada ticket se relaciona con un solo equipo. Si fallan dos equipos, son dos tickets, porque se resuelven por separado.
- Se define la clave `id_ticket`.

### 3.3 Segunda forma normal (2FN)

**Regla:** cumple 1FN y ninguna columna depende de una parte de la clave.

- Todas las tablas tienen una clave de una sola columna, por lo que no hay dependencias parciales.
- Si `comentarios` usara la clave doble `(id_ticket, numero)`, el título del ticket dependería solo de `id_ticket` y se repetiría en cada nota. Por eso el título vive en `tickets`.

### 3.4 Tercera forma normal (3FN)

**Regla:** cumple 2FN y ninguna columna depende de otra que no sea la clave.

| Dependencia encontrada | Solución |
|---|---|
| `correo` depende de la persona, no del ticket | Tabla `usuarios` |
| `ciudad` depende de la sede, no de la persona | Tabla `sedes` |
| Las horas de atención dependen de la prioridad | Tabla `prioridades` |
| El prefijo del código depende del tipo de equipo | Tabla `tipos_activo` |

### 3.5 Datos calculados que sí se guardan

| Columna | Por qué se guarda |
|---|---|
| `tickets.id_prioridad` | Se calcula con impacto y urgencia, pero es un compromiso adquirido en un momento. Si la matriz cambia, los tickets anteriores conservan su prioridad |
| `tickets.fecha_limite_respuesta` y `fecha_limite_solucion` | Dependen de horas y festivos que el administrador puede cambiar después (RN-27). Además, se ordena por ellas |
| `tickets.minutos_en_espera` | Resume las pausas y evita reconstruirlas desde el historial |
| `activos.estado`, `id_usuario_asignado` e `id_sede` | Son la situación actual. Se cambian en la misma transacción que su movimiento |

### 3.6 Datos que no se guardan

| Dato | Cómo se obtiene |
|---|---|
| Código visible `TK-000123` | `TK-` y el `id_ticket` completado a seis dígitos |
| `estado_sla` | Se calcula al consultar |
| Edad | Se calcula con la fecha de nacimiento |
| Carga del técnico | Se cuentan sus tickets sin resolver |

---

## 4. Modelo relacional

```mermaid
erDiagram
    roles ||--o{ usuarios : id_rol
    areas ||--o{ usuarios : id_area
    sedes ||--o{ usuarios : id_sede
    usuarios ||--o{ tickets : id_solicitante
    usuarios |o--o{ tickets : id_tecnico
    categorias ||--o{ tickets : id_categoria
    prioridades ||--o{ tickets : id_prioridad
    activos |o--o{ tickets : id_activo
    tickets ||--o{ comentarios : id_ticket
    usuarios ||--o{ comentarios : id_usuario
    tickets ||--o{ adjuntos : id_ticket
    usuarios ||--o{ adjuntos : id_usuario
    tickets ||--o{ historial_tickets : id_ticket
    usuarios |o--o{ historial_tickets : id_usuario
    tipos_activo ||--o{ activos : id_tipo_activo
    sedes ||--o{ activos : id_sede
    usuarios |o--o{ activos : id_usuario_asignado
    activos ||--o{ movimientos_activo : id_activo
    usuarios ||--o{ movimientos_activo : id_usuario_registra
    categorias ||--o{ articulos : id_categoria
    usuarios ||--o{ articulos : id_autor
    usuarios ||--o{ notificaciones : id_usuario
    tickets |o--o{ notificaciones : id_ticket

    roles {
        int id_rol PK
        varchar nombre UK
        varchar descripcion
    }
    sedes {
        int id_sede PK
        varchar nombre UK
        varchar ciudad
        varchar direccion
        tinyint activo
    }
    areas {
        int id_area PK
        varchar nombre UK
        tinyint activo
    }
    usuarios {
        int id_usuario PK
        int id_rol FK
        int id_area FK
        int id_sede FK
        varchar nombres
        varchar apellidos
        varchar numero_documento UK
        date fecha_nacimiento
        varchar correo UK
        varchar telefono
        char contrasena_hash
        enum estado
        tinyint debe_cambiar_contrasena
        datetime politica_aceptada_en
        tinyint intentos_fallidos
        datetime bloqueado_hasta
        int version_sesion
        datetime ultimo_acceso
        datetime creado_en
        datetime actualizado_en
    }
    categorias {
        int id_categoria PK
        varchar nombre UK
        varchar descripcion
        tinyint activo
    }
    prioridades {
        int id_prioridad PK
        varchar nombre UK
        tinyint nivel UK
        smallint horas_respuesta
        smallint horas_solucion
    }
    tickets {
        int id_ticket PK
        int id_solicitante FK
        int id_tecnico FK
        int id_categoria FK
        int id_prioridad FK
        int id_activo FK
        enum tipo
        varchar titulo
        varchar descripcion
        enum impacto
        enum urgencia
        enum estado
        datetime inicio_sla
        datetime fecha_limite_respuesta
        datetime fecha_limite_solucion
        datetime fecha_primera_respuesta
        datetime inicio_espera
        int minutos_en_espera
        varchar solucion
        datetime fecha_resolucion
        tinyint calificacion
        varchar comentario_calificacion
        smallint veces_reabierto
        datetime fecha_cierre
        datetime creado_en
        datetime actualizado_en
    }
    comentarios {
        int id_comentario PK
        int id_ticket FK
        int id_usuario FK
        varchar contenido
        tinyint es_interno
        datetime creado_en
    }
    adjuntos {
        int id_adjunto PK
        int id_ticket FK
        int id_usuario FK
        varchar nombre_original
        varchar nombre_archivo UK
        varchar tipo_mime
        int tamano_bytes
        datetime creado_en
    }
    historial_tickets {
        int id_historial PK
        int id_ticket FK
        int id_usuario FK
        enum accion
        varchar valor_anterior
        varchar valor_nuevo
        varchar detalle
        datetime creado_en
    }
    tipos_activo {
        int id_tipo_activo PK
        varchar nombre UK
        char prefijo UK
        tinyint activo
    }
    activos {
        int id_activo PK
        varchar codigo_inventario UK
        int id_tipo_activo FK
        int id_sede FK
        int id_usuario_asignado FK
        varchar marca
        varchar modelo
        varchar serial UK
        enum estado
        date fecha_compra
        date fecha_fin_garantia
        decimal costo_compra
        varchar proveedor
        varchar especificaciones
        varchar observaciones
        datetime creado_en
        datetime actualizado_en
    }
    movimientos_activo {
        int id_movimiento PK
        int id_activo FK
        int id_usuario_registra FK
        enum tipo
        int id_usuario_anterior FK
        int id_usuario_nuevo FK
        int id_sede_anterior FK
        int id_sede_nueva FK
        varchar observacion
        datetime creado_en
    }
    articulos {
        int id_articulo PK
        int id_categoria FK
        int id_autor FK
        varchar titulo
        text contenido
        enum estado
        int visitas
        datetime creado_en
        datetime actualizado_en
    }
    notificaciones {
        int id_notificacion PK
        int id_usuario FK
        int id_ticket FK
        varchar mensaje
        tinyint leida
        datetime creado_en
    }
    festivos {
        date fecha PK
        varchar nombre
    }
```

`movimientos_activo` tiene cuatro claves foráneas más (`id_usuario_anterior`, `id_usuario_nuevo`, `id_sede_anterior` e `id_sede_nueva`), que se omiten como líneas para no saturar el diagrama.

## 5. Decisiones físicas

| Tema | Decisión |
|---|---|
| Motor | InnoDB en todas las tablas, por las transacciones y claves foráneas |
| Caracteres | `utf8mb4` con cotejamiento `utf8mb4_0900_ai_ci`. Buscar "medellin" encuentra "Medellín" |
| Claves primarias | `INT UNSIGNED AUTO_INCREMENT`, salvo `festivos`, que usa la fecha |
| Verdadero o falso | `TINYINT(1)` con valores 0 y 1 |
| Listas cerradas | `ENUM` cuando el código depende del valor. Tabla cuando el administrador puede cambiarla |
| Fechas | `DATETIME` en hora de Colombia |
| Dinero | `DECIMAL(12,2)`, nunca números de coma flotante |
| Claves foráneas | `ON DELETE RESTRICT` y `ON UPDATE RESTRICT`. Nada se borra en cascada |

## 6. Índices

Las claves primarias y las columnas `UNIQUE` ya tienen índice. MySQL también crea uno por cada clave foránea. Se agregan estos:

| Tabla | Índice | Columnas | Consulta que acelera |
|---|---|---|---|
| `tickets` | `ix_tickets_estado_limite` | `estado, fecha_limite_solucion` | Lista del técnico y vencidos |
| `tickets` | `ix_tickets_tecnico_estado` | `id_tecnico, estado` | Mis tickets y carga |
| `tickets` | `ix_tickets_solicitante_creado` | `id_solicitante, creado_en` | Tickets del solicitante |
| `tickets` | `ix_tickets_creado` | `creado_en` | Reportes por fecha |
| `comentarios` | `ix_comentarios_ticket_creado` | `id_ticket, creado_en` | Línea de tiempo |
| `historial_tickets` | `ix_historial_ticket_creado` | `id_ticket, creado_en` | Línea de tiempo |
| `activos` | `ix_activos_estado` | `estado` | Filtro de la lista |
| `movimientos_activo` | `ix_movimientos_activo_creado` | `id_activo, creado_en` | Hoja de vida |
| `notificaciones` | `ix_notificaciones_usuario_leida` | `id_usuario, leida, creado_en` | Campana |
| `usuarios` | `ix_usuarios_estado` | `estado` | Cuentas pendientes |
| `articulos` | `ft_articulos_texto` (`FULLTEXT`) | `titulo, contenido` | Búsqueda y sugerencias |

## 7. Volumen previsto a tres años

| Tabla | Filas por mes | Filas en 3 años |
|---|---:|---:|
| `tickets` | 310 | 11.160 |
| `comentarios` (4 por ticket) | 1.240 | 44.640 |
| `historial_tickets` (6 por ticket) | 1.860 | 66.960 |
| `adjuntos` (0,5 por ticket) | 155 | 5.580 |
| `notificaciones` (6 por ticket) | 1.860 | 66.960 |
| `movimientos_activo` | 40 | 1.440 |

Con un promedio de 1,5 MB por adjunto se necesitan cerca de 8,5 GB en tres años. El disco de 80 GB es suficiente.

## 8. Orden de creación

Las tablas se crean respetando sus dependencias, un archivo de migración por grupo:

| Archivo | Tablas |
|---|---|
| `001-catalogos.sql` | `roles`, `sedes`, `areas`, `categorias`, `prioridades`, `tipos_activo`, `festivos` |
| `002-usuarios.sql` | `usuarios` |
| `003-activos.sql` | `activos`, `movimientos_activo` |
| `004-tickets.sql` | `tickets`, `comentarios`, `adjuntos`, `historial_tickets` |
| `005-articulos-y-avisos.sql` | `articulos`, `notificaciones` |

El ejecutor de migraciones mantiene una tabla técnica, `migraciones_aplicadas`, con el nombre del archivo y la fecha. No forma parte del modelo del negocio ni se cuenta entre las 16 tablas.
