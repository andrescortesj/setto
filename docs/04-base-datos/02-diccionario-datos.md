# Diccionario de datos

> Setto · 16 tablas · MySQL 8.4 LTS · Versión 1.0 · 24 de diciembre de 2026

## 1. Cómo leerlo

| Abreviatura | Significado |
|---|---|
| **PK** | Clave primaria |
| **FK** | Clave foránea |
| **UQ** | Valor único |
| **NN** | Obligatorio (`NOT NULL`) |
| **AI** | Numeración automática |
| 🔒 | Dato personal o sensible |

- Toda clave foránea usa `ON DELETE RESTRICT` y `ON UPDATE RESTRICT`.
- `creado_en` siempre es `DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP`.
- `actualizado_en` agrega `ON UPDATE CURRENT_TIMESTAMP`.
- Las longitudes mínimas y formatos se validan en el servidor. La base de datos protege lo esencial con `CHECK`.

---

## 2. Tablas de configuración

### 2.1 `roles`

Los tres perfiles del sistema. No se editan desde la aplicación.

| Columna | Tipo | Restricciones | Predeterminado | Descripción |
|---|---|---|---|---|
| `id_rol` | INT UNSIGNED | PK, AI | — | Identificador |
| `nombre` | VARCHAR(20) | NN, UQ | — | `solicitante`, `tecnico` o `administrador` |
| `descripcion` | VARCHAR(200) | NN | — | Explicación del rol |

### 2.2 `sedes`

| Columna | Tipo | Restricciones | Predeterminado | Descripción |
|---|---|---|---|---|
| `id_sede` | INT UNSIGNED | PK, AI | — | Identificador |
| `nombre` | VARCHAR(80) | NN, UQ | — | Nombre visible |
| `ciudad` | VARCHAR(60) | NN | — | Ciudad |
| `direccion` | VARCHAR(150) | — | NULL | Dirección física |
| `activo` | TINYINT(1) | NN, CHECK (0 o 1) | 1 | Se ofrece en formularios |

### 2.3 `areas`

| Columna | Tipo | Restricciones | Predeterminado | Descripción |
|---|---|---|---|---|
| `id_area` | INT UNSIGNED | PK, AI | — | Identificador |
| `nombre` | VARCHAR(80) | NN, UQ | — | Nombre visible |
| `activo` | TINYINT(1) | NN, CHECK (0 o 1) | 1 | Se ofrece en formularios |

### 2.4 `categorias`

Se usan en tickets y artículos.

| Columna | Tipo | Restricciones | Predeterminado | Descripción |
|---|---|---|---|---|
| `id_categoria` | INT UNSIGNED | PK, AI | — | Identificador |
| `nombre` | VARCHAR(80) | NN, UQ | — | Nombre visible |
| `descripcion` | VARCHAR(200) | — | NULL | Ayuda para elegirla |
| `activo` | TINYINT(1) | NN, CHECK (0 o 1) | 1 | Se ofrece en formularios |

### 2.5 `prioridades`

Tiempos de atención. Tiene cuatro filas fijas y solo se editan las horas.

| Columna | Tipo | Restricciones | Predeterminado | Descripción |
|---|---|---|---|---|
| `id_prioridad` | INT UNSIGNED | PK, AI | — | Identificador |
| `nombre` | VARCHAR(20) | NN, UQ | — | `critica`, `alta`, `media` o `baja` |
| `nivel` | TINYINT UNSIGNED | NN, UQ, CHECK (1 a 4) | — | 1 es la más importante |
| `horas_respuesta` | SMALLINT UNSIGNED | NN, CHECK (mayor que 0) | — | Horas hábiles para la primera respuesta |
| `horas_solucion` | SMALLINT UNSIGNED | NN, CHECK (mayor o igual a `horas_respuesta`) | — | Horas hábiles para resolver |

### 2.6 `tipos_activo`

| Columna | Tipo | Restricciones | Predeterminado | Descripción |
|---|---|---|---|---|
| `id_tipo_activo` | INT UNSIGNED | PK, AI | — | Identificador |
| `nombre` | VARCHAR(60) | NN, UQ | — | Por ejemplo, Portátil |
| `prefijo` | CHAR(3) | NN, UQ | — | Tres letras mayúsculas para el código |
| `activo` | TINYINT(1) | NN, CHECK (0 o 1) | 1 | Se ofrece en formularios |

### 2.7 `festivos`

| Columna | Tipo | Restricciones | Predeterminado | Descripción |
|---|---|---|---|---|
| `fecha` | DATE | PK | — | Día no hábil |
| `nombre` | VARCHAR(80) | NN | — | Nombre del festivo |

---

## 3. Personas

### 3.1 `usuarios`

| Columna | Tipo | Restricciones | Predeterminado | Descripción |
|---|---|---|---|---|
| `id_usuario` | INT UNSIGNED | PK, AI | — | Identificador |
| `id_rol` | INT UNSIGNED | FK `roles`, NN | — | Perfil |
| `id_area` | INT UNSIGNED | FK `areas`, NN | — | Área |
| `id_sede` | INT UNSIGNED | FK `sedes`, NN | — | Sede |
| `nombres` 🔒 | VARCHAR(80) | NN | — | Nombres |
| `apellidos` 🔒 | VARCHAR(80) | NN | — | Apellidos |
| `numero_documento` 🔒 | VARCHAR(10) | NN, UQ | — | Cédula sin puntos. Verifica identidad por teléfono |
| `fecha_nacimiento` 🔒 | DATE | NN | — | Verifica identidad y mayoría de edad |
| `correo` 🔒 | VARCHAR(120) | NN, UQ | — | Correo corporativo en minúsculas |
| `telefono` 🔒 | VARCHAR(10) | NN | — | Celular o fijo de 10 dígitos |
| `contrasena_hash` 🔒 | CHAR(60) | NN | — | Resumen bcrypt. Nunca sale del servidor |
| `estado` | ENUM('pendiente','activo','inactivo') | NN | 'pendiente' | Situación de la cuenta |
| `debe_cambiar_contrasena` | TINYINT(1) | NN, CHECK (0 o 1) | 0 | 1 si tiene contraseña temporal |
| `politica_aceptada_en` | DATETIME | — | NULL | Cuándo autorizó el tratamiento de datos |
| `intentos_fallidos` | TINYINT UNSIGNED | NN | 0 | Fallos seguidos |
| `bloqueado_hasta` | DATETIME | — | NULL | Fin del bloqueo |
| `version_sesion` | INT UNSIGNED | NN | 1 | Al aumentar, invalida las sesiones abiertas |
| `ultimo_acceso` | DATETIME | — | NULL | Último ingreso correcto |
| `creado_en` | DATETIME | NN | Fecha actual | Creación |
| `actualizado_en` | DATETIME | NN | Fecha actual | Último cambio |

---

## 4. Tickets

### 4.1 `tickets`

| Columna | Tipo | Restricciones | Predeterminado | Descripción |
|---|---|---|---|---|
| `id_ticket` | INT UNSIGNED | PK, AI | — | Identificador. Se muestra como `TK-000000` |
| `id_solicitante` | INT UNSIGNED | FK `usuarios`, NN | — | Quien tiene el problema |
| `id_tecnico` | INT UNSIGNED | FK `usuarios` | NULL | Responsable. Vacío si está abierto |
| `id_categoria` | INT UNSIGNED | FK `categorias`, NN | — | Tema |
| `id_prioridad` | INT UNSIGNED | FK `prioridades`, NN | — | Calculada por el sistema |
| `id_activo` | INT UNSIGNED | FK `activos` | NULL | Equipo afectado |
| `tipo` | ENUM('incidente','solicitud') | NN | 'incidente' | Falla o petición |
| `titulo` | VARCHAR(120) | NN | — | Resumen, desde 8 caracteres |
| `descripcion` | VARCHAR(2000) | NN | — | Detalle, desde 15 caracteres |
| `impacto` | ENUM('bajo','medio','alto') | NN | — | A cuántos afecta |
| `urgencia` | ENUM('baja','media','alta') | NN | — | Cuánto impide trabajar |
| `estado` | ENUM('abierto','asignado','en_proceso','en_espera','resuelto','cerrado','cancelado') | NN | 'abierto' | Etapa actual |
| `inicio_sla` | DATETIME | NN | Fecha actual | Inicio del ciclo. Cambia al reabrir |
| `fecha_limite_respuesta` | DATETIME | NN | — | Plazo de primera respuesta |
| `fecha_limite_solucion` | DATETIME | NN | — | Plazo de solución |
| `fecha_primera_respuesta` | DATETIME | — | NULL | Primera respuesta real |
| `inicio_espera` | DATETIME | — | NULL | Inicio de la pausa actual |
| `minutos_en_espera` | INT UNSIGNED | NN | 0 | Pausas acumuladas del ciclo, en minutos hábiles |
| `solucion` | VARCHAR(2000) | — | NULL | Solución, desde 20 caracteres |
| `fecha_resolucion` | DATETIME | — | NULL | Cuándo se resolvió |
| `calificacion` | TINYINT UNSIGNED | CHECK (1 a 5) | NULL | Satisfacción |
| `comentario_calificacion` | VARCHAR(500) | — | NULL | Obligatorio con 1 o 2 |
| `veces_reabierto` | SMALLINT UNSIGNED | NN | 0 | Cantidad de reaperturas |
| `fecha_cierre` | DATETIME | — | NULL | Cierre o cancelación |
| `creado_en` | DATETIME | NN | Fecha actual | Creación |
| `actualizado_en` | DATETIME | NN | Fecha actual | Último cambio |

**Restricciones de tabla**

| Nombre | Condición |
|---|---|
| `ck_tickets_limites` | `fecha_limite_solucion` es mayor o igual a `fecha_limite_respuesta` |
| `ck_tickets_tecnico` | Si `estado` es `asignado`, `en_proceso`, `en_espera` o `resuelto`, `id_tecnico` no está vacío |
| `ck_tickets_espera` | `inicio_espera` tiene valor solo si `estado` es `en_espera` |

`ck_tickets_limites` se cumple también al reabrir, porque la nueva fecha de solución siempre es posterior a la original.

### 4.2 `comentarios`

| Columna | Tipo | Restricciones | Predeterminado | Descripción |
|---|---|---|---|---|
| `id_comentario` | INT UNSIGNED | PK, AI | — | Identificador |
| `id_ticket` | INT UNSIGNED | FK `tickets`, NN | — | Ticket |
| `id_usuario` | INT UNSIGNED | FK `usuarios`, NN | — | Autor |
| `contenido` | VARCHAR(2000) | NN | — | Texto |
| `es_interno` | TINYINT(1) | NN, CHECK (0 o 1) | 0 | 1 si solo lo ve TI |
| `creado_en` | DATETIME | NN | Fecha actual | Publicación |

### 4.3 `adjuntos`

| Columna | Tipo | Restricciones | Predeterminado | Descripción |
|---|---|---|---|---|
| `id_adjunto` | INT UNSIGNED | PK, AI | — | Identificador |
| `id_ticket` | INT UNSIGNED | FK `tickets`, NN | — | Ticket |
| `id_usuario` | INT UNSIGNED | FK `usuarios`, NN | — | Quien lo subió |
| `nombre_original` | VARCHAR(150) | NN | — | Nombre que ve la persona |
| `nombre_archivo` | VARCHAR(60) | NN, UQ | — | Nombre generado en el disco |
| `tipo_mime` | ENUM('image/jpeg','image/png','application/pdf') | NN | — | Tipo comprobado |
| `tamano_bytes` | INT UNSIGNED | NN, CHECK (1 a 5242880) | — | Tamaño |
| `creado_en` | DATETIME | NN | Fecha actual | Carga |

### 4.4 `historial_tickets`

Solo se agregan filas. Nunca se modifican.

| Columna | Tipo | Restricciones | Predeterminado | Descripción |
|---|---|---|---|---|
| `id_historial` | INT UNSIGNED | PK, AI | — | Identificador |
| `id_ticket` | INT UNSIGNED | FK `tickets`, NN | — | Ticket |
| `id_usuario` | INT UNSIGNED | FK `usuarios` | NULL | Autor. Vacío si fue el sistema |
| `accion` | ENUM('creacion','asignacion','estado','clasificacion','adjunto','solucion','cierre','reapertura','cancelacion') | NN | — | Qué ocurrió |
| `valor_anterior` | VARCHAR(200) | — | NULL | Antes del cambio |
| `valor_nuevo` | VARCHAR(200) | — | NULL | Después del cambio |
| `detalle` | VARCHAR(2000) | — | NULL | Motivo o solución |
| `creado_en` | DATETIME | NN | Fecha actual | Cuándo |

---

## 5. Inventario

### 5.1 `activos`

| Columna | Tipo | Restricciones | Predeterminado | Descripción |
|---|---|---|---|---|
| `id_activo` | INT UNSIGNED | PK, AI | — | Identificador |
| `codigo_inventario` | VARCHAR(12) | NN, UQ | — | Placa con formato `ALT-XXX-0000` |
| `id_tipo_activo` | INT UNSIGNED | FK `tipos_activo`, NN | — | Tipo. Su prefijo coincide con el código |
| `id_sede` | INT UNSIGNED | FK `sedes`, NN | — | Ubicación actual |
| `id_usuario_asignado` | INT UNSIGNED | FK `usuarios` | NULL | Responsable actual |
| `marca` | VARCHAR(60) | NN | — | Marca |
| `modelo` | VARCHAR(80) | NN | — | Modelo |
| `serial` | VARCHAR(60) | NN, UQ | — | Serial del fabricante, en mayúsculas |
| `estado` | ENUM('disponible','asignado','en_reparacion','dado_de_baja') | NN | 'disponible' | Situación actual |
| `fecha_compra` | DATE | — | NULL | Compra |
| `fecha_fin_garantia` | DATE | CHECK (no anterior a la compra) | NULL | Fin de garantía |
| `costo_compra` | DECIMAL(12,2) | CHECK (0 o más) | NULL | Valor en COP |
| `proveedor` | VARCHAR(100) | — | NULL | A quién reclamar la garantía |
| `especificaciones` | VARCHAR(500) | — | NULL | Procesador, memoria y disco |
| `observaciones` | VARCHAR(500) | — | NULL | Notas |
| `creado_en` | DATETIME | NN | Fecha actual | Registro |
| `actualizado_en` | DATETIME | NN | Fecha actual | Último cambio |

**Restricción de tabla `ck_activos_responsable`:** `id_usuario_asignado` tiene valor únicamente si `estado` es `asignado`.

### 5.2 `movimientos_activo`

Solo se agregan filas. Nunca se modifican.

| Columna | Tipo | Restricciones | Predeterminado | Descripción |
|---|---|---|---|---|
| `id_movimiento` | INT UNSIGNED | PK, AI | — | Identificador |
| `id_activo` | INT UNSIGNED | FK `activos`, NN | — | Equipo |
| `id_usuario_registra` | INT UNSIGNED | FK `usuarios`, NN | — | Autor del registro |
| `tipo` | ENUM('registro','asignacion','devolucion','traslado','reparacion','retorno_reparacion','baja') | NN | — | Movimiento |
| `id_usuario_anterior` | INT UNSIGNED | FK `usuarios` | NULL | Responsable que entrega |
| `id_usuario_nuevo` | INT UNSIGNED | FK `usuarios` | NULL | Responsable que recibe |
| `id_sede_anterior` | INT UNSIGNED | FK `sedes` | NULL | Sede de origen |
| `id_sede_nueva` | INT UNSIGNED | FK `sedes` | NULL | Sede de destino |
| `observacion` | VARCHAR(500) | — | NULL | Detalle |
| `creado_en` | DATETIME | NN | Fecha actual | Cuándo |

---

## 6. Conocimiento y avisos

### 6.1 `articulos`

| Columna | Tipo | Restricciones | Predeterminado | Descripción |
|---|---|---|---|---|
| `id_articulo` | INT UNSIGNED | PK, AI | — | Identificador |
| `id_categoria` | INT UNSIGNED | FK `categorias`, NN | — | Tema |
| `id_autor` | INT UNSIGNED | FK `usuarios`, NN | — | Autor |
| `titulo` | VARCHAR(150) | NN | — | Título, desde 8 caracteres |
| `contenido` | TEXT | NN | — | Texto plano de 50 a 10.000 caracteres |
| `estado` | ENUM('borrador','publicado','archivado') | NN | 'borrador' | Visibilidad |
| `visitas` | INT UNSIGNED | NN | 0 | Lecturas |
| `creado_en` | DATETIME | NN | Fecha actual | Creación |
| `actualizado_en` | DATETIME | NN | Fecha actual | Último cambio |

Al sumar una visita se conserva `actualizado_en` de forma explícita, para que leer no parezca editar.

### 6.2 `notificaciones`

| Columna | Tipo | Restricciones | Predeterminado | Descripción |
|---|---|---|---|---|
| `id_notificacion` | INT UNSIGNED | PK, AI | — | Identificador |
| `id_usuario` | INT UNSIGNED | FK `usuarios`, NN | — | Destinatario |
| `id_ticket` | INT UNSIGNED | FK `tickets` | NULL | Ticket relacionado. Vacío si trata de una cuenta |
| `mensaje` | VARCHAR(250) | NN | — | Texto |
| `leida` | TINYINT(1) | NN, CHECK (0 o 1) | 0 | 1 si ya se leyó |
| `creado_en` | DATETIME | NN | Fecha actual | Cuándo |

---

## 7. Valores y su texto en pantalla

| Valor guardado | Texto | Valor guardado | Texto |
|---|---|---|---|
| `abierto` | Abierto | `disponible` | Disponible |
| `asignado` (ticket) | Asignado | `asignado` (activo) | Asignado |
| `en_proceso` | En proceso | `en_reparacion` | En reparación |
| `en_espera` | En espera | `dado_de_baja` | Dado de baja |
| `resuelto` | Resuelto | `critica` | Crítica |
| `cerrado` | Cerrado | `alta` | Alta |
| `cancelado` | Cancelado | `media` | Media |
| `pendiente` | Pendiente | `baja` (prioridad) | Baja |
| `activo` (usuario) | Activo | `baja` (movimiento) | Baja del equipo |
| `inactivo` | Inactivo | `retorno_reparacion` | Retorno de reparación |

La traducción está en un solo archivo del cliente, `utilidades/textos.js`.

## 8. Convenciones de nombres

| Elemento | Regla | Ejemplo |
|---|---|---|
| Tabla | Plural, `snake_case` | `historial_tickets` |
| Clave primaria | `id_` y el singular | `id_ticket` |
| Clave foránea | Igual a la clave que referencia, o según su función | `id_categoria`, `id_solicitante` |
| Fecha con hora | `fecha_…` o `…_en` | `fecha_cierre`, `creado_en` |
| Verdadero o falso | Adjetivo o `es_`, `debe_` | `activo`, `es_interno` |
| Índice | `ix_tabla_columnas` | `ix_tickets_creado` |
| Clave foránea (nombre) | `fk_tabla_columna` | `fk_tickets_id_tecnico` |
| Único | `uq_tabla_columna` | `uq_usuarios_correo` |
| Comprobación | `ck_tabla_tema` | `ck_tickets_espera` |
