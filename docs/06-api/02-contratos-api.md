# Contratos de la API

> Setto · 50 puntos de acceso · Versión 1.0 · 24 de diciembre de 2026

## 1. Cómo leer este documento

- Todas las rutas llevan el prefijo `/api/v1`.
- Roles: **P** público, **S** solicitante, **T** técnico, **A** administrador.
- Los errores `400 DATOS_INVALIDOS`, `401 SESION_INVALIDA`, `403 SIN_PERMISO`, `429` y `500` pueden aparecer en cualquier ruta donde apliquen. Cada ficha menciona solo los propios.
- Los ejemplos JSON ilustran la forma, no son código.
- Formatos y paginación están en [Convenciones](01-convenciones-api.md).

## 2. Índice

| N.º | Método | Ruta | Roles | Función |
|---:|---|---|---|---|
| 1 | GET | `/autenticacion/opciones-registro` | P | Sedes y áreas activas |
| 2 | POST | `/autenticacion/registro` | P | Solicitar cuenta |
| 3 | POST | `/autenticacion/inicio-sesion` | P | Entrar |
| 4 | POST | `/autenticacion/cierre-sesion` | S, T, A | Salir |
| 5 | GET | `/autenticacion/perfil` | S, T, A | Datos propios |
| 6 | PATCH | `/autenticacion/perfil` | S, T, A | Cambiar teléfono o sede |
| 7 | POST | `/autenticacion/cambiar-contrasena` | S, T, A | Cambiar la contraseña |
| 8 | GET | `/usuarios` | T, A | Listar |
| 9 | POST | `/usuarios` | A | Crear |
| 10 | GET | `/usuarios/{id_usuario}` | A | Consultar |
| 11 | PATCH | `/usuarios/{id_usuario}` | A | Editar |
| 12 | PATCH | `/usuarios/{id_usuario}/estado` | A | Aprobar, activar o desactivar |
| 13 | POST | `/usuarios/{id_usuario}/restablecer-contrasena` | A | Generar contraseña temporal |
| 14 | GET | `/tecnicos/carga` | A | Técnicos por carga |
| 15 | GET | `/tickets` | S, T, A | Listar |
| 16 | POST | `/tickets` | S, T, A | Crear |
| 17 | GET | `/tickets/{id_ticket}` | S, T, A | Detalle |
| 18 | PATCH | `/tickets/{id_ticket}/asignacion` | T, A | Asignar o tomar |
| 19 | PATCH | `/tickets/{id_ticket}/clasificacion` | T, A | Clasificar |
| 20 | PATCH | `/tickets/{id_ticket}/estado` | S, T, A | Iniciar, pausar, retomar o cancelar |
| 21 | POST | `/tickets/{id_ticket}/solucion` | T, A | Resolver |
| 22 | POST | `/tickets/{id_ticket}/cierre` | S, T, A | Confirmar y calificar |
| 23 | POST | `/tickets/{id_ticket}/reapertura` | S, T, A | Reabrir |
| 24 | POST | `/tickets/{id_ticket}/comentarios` | S, T, A | Comentar |
| 25 | POST | `/tickets/{id_ticket}/adjuntos` | S, T, A | Adjuntar |
| 26 | GET | `/adjuntos/{id_adjunto}/descarga` | S, T, A | Descargar |
| 27 | GET | `/activos` | S, T, A | Listar |
| 28 | POST | `/activos` | T, A | Registrar |
| 29 | GET | `/activos/{id_activo}` | S, T, A | Hoja de vida |
| 30 | PATCH | `/activos/{id_activo}` | T, A | Editar |
| 31 | POST | `/activos/{id_activo}/movimientos` | T, A | Mover |
| 32 | GET | `/articulos` | S, T, A | Buscar |
| 33 | POST | `/articulos` | T, A | Crear |
| 34 | GET | `/articulos/{id_articulo}` | S, T, A | Leer |
| 35 | PATCH | `/articulos/{id_articulo}` | T, A | Editar, publicar o archivar |
| 36 | GET | `/catalogos/{catalogo}` | S, T, A | Listar catálogo |
| 37 | POST | `/catalogos/{catalogo}` | A | Crear registro |
| 38 | PATCH | `/catalogos/{catalogo}/{id}` | A | Editar, activar o desactivar |
| 39 | GET | `/prioridades` | S, T, A | Listar tiempos |
| 40 | PATCH | `/prioridades/{id_prioridad}` | A | Cambiar tiempos |
| 41 | GET | `/festivos` | T, A | Listar por año |
| 42 | POST | `/festivos` | A | Agregar |
| 43 | DELETE | `/festivos/{fecha}` | A | Quitar |
| 44 | GET | `/notificaciones` | S, T, A | Listar avisos |
| 45 | PATCH | `/notificaciones/{id_notificacion}/lectura` | S, T, A | Marcar uno |
| 46 | PATCH | `/notificaciones/lectura` | S, T, A | Marcar todos |
| 47 | GET | `/reportes/resumen` | T, A | Indicadores |
| 48 | GET | `/reportes/tickets/exportacion` | A | CSV de tickets |
| 49 | GET | `/reportes/activos/exportacion` | A | CSV de activos |
| 50 | GET | `/salud` | P | Estado del servicio |

---

## 3. Autenticación

### 1. GET `/autenticacion/opciones-registro`

Respuesta `200`:

```json
{
  "datos": {
    "sedes": [ { "id_sede": 1, "nombre": "Principal", "ciudad": "Bogotá" } ],
    "areas": [ { "id_area": 2, "nombre": "Comercial" } ]
  }
}
```

### 2. POST `/autenticacion/registro`

```json
{
  "nombres": "Natalia",
  "apellidos": "Rojas",
  "numero_documento": "1000000007",
  "fecha_nacimiento": "1999-01-21",
  "correo": "natalia.rojas@altavela.com.co",
  "telefono": "3000000007",
  "id_sede": 1,
  "id_area": 4,
  "contrasena": "********",
  "acepta_politica": true
}
```

Respuesta `201`: `{ "datos": { "id_usuario": 7, "estado": "pendiente" } }`

| Validación | Error |
|---|---|
| Formatos de la [sección 10 de reglas](../02-requisitos/03-reglas-negocio-y-flujos.md#10-validaciones-de-datos) | 400 `DATOS_INVALIDOS` |
| `acepta_politica` debe ser `true` | 400 `DATOS_INVALIDOS` |
| Sede y área activas | 400 `DATOS_INVALIDOS` |
| Correo o documento existente | 409 `DATO_DUPLICADO`, con el campo en `detalles` |

El rol nunca se recibe. Si llega, se ignora.

### 3. POST `/autenticacion/inicio-sesion`

```json
{ "correo": "paola.renteria@altavela.com.co", "contrasena": "********" }
```

Respuesta `200`:

```json
{
  "datos": {
    "credencial": "eyJhbGciOi…",
    "vence_en": "2027-02-01T17:00:00-05:00",
    "usuario": {
      "id_usuario": 4,
      "nombres": "Paola",
      "apellidos": "Rentería",
      "rol": "solicitante",
      "debe_cambiar_contrasena": false,
      "politica_aceptada": true
    }
  }
}
```

Errores: 401 `CREDENCIALES_INVALIDAS`, 403 `CUENTA_PENDIENTE`, 403 `CUENTA_INACTIVA` y 423 `CUENTA_BLOQUEADA`.

### 4. POST `/autenticacion/cierre-sesion`

Sin cuerpo. Respuesta `204`. Aumenta `version_sesion` y cierra la sesión en todos los dispositivos.

### 5. GET `/autenticacion/perfil`

Respuesta `200`:

```json
{
  "datos": {
    "id_usuario": 4,
    "nombres": "Paola",
    "apellidos": "Rentería",
    "numero_documento": "1000000004",
    "fecha_nacimiento": "1996-11-03",
    "correo": "paola.renteria@altavela.com.co",
    "telefono": "3000000004",
    "rol": "solicitante",
    "id_sede": 2,
    "sede": "Medellín",
    "id_area": 2,
    "area": "Comercial",
    "debe_cambiar_contrasena": false,
    "politica_aceptada": true
  }
}
```

### 6. PATCH `/autenticacion/perfil`

Acepta `telefono` e `id_sede`, al menos uno. Responde `200` con el perfil. Cualquier otro campo se ignora.

### 7. POST `/autenticacion/cambiar-contrasena`

```json
{
  "contrasena_actual": "********",
  "contrasena_nueva": "********",
  "acepta_politica": true
}
```

`acepta_politica` es obligatorio solo si aún no se ha aceptado. Respuesta `200` con una nueva `credencial` y `vence_en`, porque las anteriores dejan de servir.

| Validación | Error |
|---|---|
| La actual es correcta | 401 `CREDENCIALES_INVALIDAS` |
| La nueva cumple RN-02 y es distinta | 400 `DATOS_INVALIDOS` |

La interfaz no cierra la sesión ante este `401`. Muestra el error junto al campo.

---

## 4. Usuarios

### 8. GET `/usuarios`

| Filtro | Valores |
|---|---|
| `busqueda` | Nombre, apellido o correo |
| `rol` | `solicitante`, `tecnico`, `administrador` |
| `estado` | `pendiente`, `activo`, `inactivo` |
| `id_sede` | Identificador |
| `orden` | `apellidos` (predeterminado), `creado_en`, `ultimo_acceso` |

```json
{
  "datos": [
    {
      "id_usuario": 4,
      "nombres": "Paola",
      "apellidos": "Rentería",
      "correo": "paola.renteria@altavela.com.co",
      "telefono": "3000000004",
      "rol": "solicitante",
      "area": "Comercial",
      "sede": "Medellín",
      "estado": "activo"
    }
  ],
  "paginacion": { "pagina": 1, "limite": 20, "total": 1, "paginas": 1 }
}
```

El técnico solo recibe usuarios activos. Al administrador se le agrega `ultimo_acceso`. El documento y la fecha de nacimiento nunca aparecen en la lista. Los pendientes van primero.

### 9. POST `/usuarios`

Mismos campos del registro, sin `contrasena` ni `acepta_politica`, y con `rol` obligatorio. La cuenta nace activa. Respuesta `201`:

```json
{
  "datos": { "id_usuario": 8, "estado": "activo", "contrasena_temporal": "Kp7m-Xq2v-9R" }
}
```

Es la única respuesta que muestra la contraseña temporal, junto con la número 13. Error: 409 `DATO_DUPLICADO`.

### 10. GET `/usuarios/{id_usuario}`

Responde el mismo objeto del perfil, más `estado`, `ultimo_acceso`, `activos_a_cargo` y `tickets_pendientes`, que son cantidades. Error: 404 `NO_ENCONTRADO`.

### 11. PATCH `/usuarios/{id_usuario}`

Acepta `nombres`, `apellidos`, `numero_documento`, `fecha_nacimiento`, `correo`, `telefono`, `id_sede`, `id_area` y `rol`. Responde `200` con el usuario.

| Validación | Error |
|---|---|
| Correo o documento no repetido | 409 `DATO_DUPLICADO` |
| No cambia su propio rol ni deja el sistema sin administradores | 422 `REGLA_INCUMPLIDA` |
| Un técnico con tickets sin resolver no pasa a solicitante | 422 `REGLA_INCUMPLIDA` |

### 12. PATCH `/usuarios/{id_usuario}/estado`

`{ "estado": "activo" }` o `{ "estado": "inactivo" }`. Responde `200` con `id_usuario` y `estado`.

| Validación | Error |
|---|---|
| No es su propia cuenta ni el último administrador (RN-05) | 422 `REGLA_INCUMPLIDA` |
| Sin activos a cargo ni tickets por atender (RN-23) | 422 `REGLA_INCUMPLIDA`, con las cantidades en el mensaje |

### 13. POST `/usuarios/{id_usuario}/restablecer-contrasena`

Sin cuerpo. Responde `200` con `{ "datos": { "contrasena_temporal": "Kp7m-Xq2v-9R" } }`. Invalida las sesiones, quita el bloqueo y obliga a cambiarla. No se usa sobre la cuenta propia: 422 `REGLA_INCUMPLIDA`.

### 14. GET `/tecnicos/carga`

```json
{
  "datos": [
    { "id_usuario": 3, "nombre_completo": "Sandra Mejía", "sede": "Medellín", "tickets_pendientes": 4, "sugerido": true },
    { "id_usuario": 2, "nombre_completo": "Camilo Ospina", "sede": "Principal", "tickets_pendientes": 9, "sugerido": false }
  ]
}
```

Incluye técnicos y administradores activos, sin paginación.

---

## 5. Tickets

### 15. GET `/tickets`

| Filtro | Valores |
|---|---|
| `busqueda` | Código `TK-000123`, número o palabras del título |
| `estado` | Uno o varios |
| `prioridad` | `critica`, `alta`, `media`, `baja` |
| `id_categoria`, `id_sede` | Identificador. La sede es la del solicitante |
| `id_tecnico` | Identificador, `yo` o `sin_asignar` |
| `id_activo` | Identificador |
| `vencidos` | `true` |
| `propios` | `true` para ver solo los que pedí. Útil para T y A |
| `orden` | `fecha_limite_solucion` (T y A), `-creado_en` (S), `actualizado_en` |

```json
{
  "datos": [
    {
      "id_ticket": 121,
      "codigo": "TK-000121",
      "titulo": "No puedo entrar al sistema de pedidos",
      "tipo": "incidente",
      "estado": "en_proceso",
      "prioridad": "media",
      "categoria": "Acceso y contraseñas",
      "solicitante": "Paola Rentería",
      "sede": "Medellín",
      "tecnico": "Sandra Mejía",
      "estado_sla": "por_vencer",
      "fecha_limite_solucion": "2027-02-03T09:00:00-05:00",
      "creado_en": "2027-02-01T09:00:00-05:00"
    }
  ],
  "paginacion": { "pagina": 1, "limite": 20, "total": 86, "paginas": 5 }
}
```

Al solicitante se le aplica siempre el filtro por dueño. Los filtros de técnico y sede se ignoran para ese rol.

### 16. POST `/tickets`

```json
{
  "titulo": "No imprime la guía de despacho",
  "descripcion": "La impresora de la bodega enciende, pero no saca las guías.",
  "tipo": "incidente",
  "id_categoria": 2,
  "impacto": "medio",
  "urgencia": "alta",
  "id_activo": 4,
  "id_solicitante": 5
}
```

`id_activo` e `id_solicitante` son opcionales. El segundo solo lo usan T y A. Respuesta `201`:

```json
{
  "datos": {
    "id_ticket": 123,
    "codigo": "TK-000123",
    "estado": "abierto",
    "prioridad": "alta",
    "fecha_limite_respuesta": "2027-02-01T11:00:00-05:00",
    "fecha_limite_solucion": "2027-02-02T09:00:00-05:00"
  }
}
```

El ejemplo corresponde a un ticket creado el lunes 1 de febrero de 2027 a las 9:00.

| Validación | Error |
|---|---|
| Título de 8 a 120 y descripción de 15 a 2.000 caracteres | 400 `DATOS_INVALIDOS` |
| Categoría activa | 400 `DATOS_INVALIDOS` |
| El solicitante solo elige equipos a su cargo | 400 `DATOS_INVALIDOS` |
| `id_solicitante` enviado por un solicitante | 403 `SIN_PERMISO` |
| `prioridad` enviada por el cliente | Se ignora |

### 17. GET `/tickets/{id_ticket}`

```json
{
  "datos": {
    "id_ticket": 121,
    "codigo": "TK-000121",
    "titulo": "No puedo entrar al sistema de pedidos",
    "descripcion": "Desde ayer no me recibe la clave.",
    "tipo": "incidente",
    "estado": "en_proceso",
    "impacto": "bajo",
    "urgencia": "alta",
    "prioridad": "media",
    "id_categoria": 1,
    "categoria": "Acceso y contraseñas",
    "solicitante": { "id_usuario": 4, "nombre_completo": "Paola Rentería", "telefono": "3000000004", "area": "Comercial", "sede": "Medellín" },
    "tecnico": { "id_usuario": 3, "nombre_completo": "Sandra Mejía" },
    "activo": null,
    "estado_sla": "por_vencer",
    "fecha_limite_respuesta": "2027-02-01T13:00:00-05:00",
    "fecha_limite_solucion": "2027-02-03T09:00:00-05:00",
    "fecha_primera_respuesta": "2027-02-01T09:45:00-05:00",
    "fecha_resolucion": null,
    "solucion": null,
    "calificacion": null,
    "comentario_calificacion": null,
    "veces_reabierto": 0,
    "creado_en": "2027-02-01T09:00:00-05:00",
    "comentarios": [
      { "id_comentario": 310, "id_usuario": 3, "autor": "Sandra Mejía", "contenido": "¿Te aparece algún código?", "es_interno": false, "creado_en": "2027-02-01T09:45:00-05:00" }
    ],
    "adjuntos": [
      { "id_adjunto": 58, "nombre_original": "captura.png", "tipo_mime": "image/png", "tamano_bytes": 184320, "autor": "Paola Rentería", "creado_en": "2027-02-01T09:00:00-05:00" }
    ],
    "historial": [
      { "id_historial": 801, "accion": "asignacion", "valor_anterior": null, "valor_nuevo": "Sandra Mejía", "detalle": null, "autor": "Luisa Fernanda Cárdenas", "creado_en": "2027-02-01T09:20:00-05:00" }
    ],
    "acciones": ["poner_en_espera", "resolver", "clasificar", "comentar", "adjuntar"]
  }
}
```

`acciones` indica lo que esta persona puede hacer ahora. La interfaz muestra solo esos botones y no repite las reglas. Valores posibles: `tomar`, `asignar`, `clasificar`, `iniciar`, `poner_en_espera`, `retomar`, `resolver`, `cancelar`, `cerrar`, `reabrir`, `comentar`, `comentar_interno` y `adjuntar`.

Al solicitante no se le envían comentarios internos. Error: 404 `NO_ENCONTRADO`.

### 18. PATCH `/tickets/{id_ticket}/asignacion`

`{ "id_tecnico": 3 }`. Para tomarlo, el técnico envía su propio identificador. Responde `200` con `id_ticket`, `estado` y `tecnico`.

| Situación | Error |
|---|---|
| Un técnico intenta asignarlo a otra persona | 403 `SIN_PERMISO` |
| Un técnico intenta tomarlo y ya no está abierto | 409 `CONFLICTO_ESTADO` |
| La persona no es técnico ni administrador activo | 422 `REGLA_INCUMPLIDA` |
| El ticket está resuelto, cerrado o cancelado | 422 `TRANSICION_INVALIDA` |

### 19. PATCH `/tickets/{id_ticket}/clasificacion`

`{ "id_categoria": 1, "impacto": "medio", "urgencia": "alta" }`, al menos un campo. Responde `200` con `prioridad` y las dos fechas límite. Errores: 403 `SIN_PERMISO` si no es su ticket y 422 `TRANSICION_INVALIDA` si ya está resuelto, cerrado o cancelado.

### 20. PATCH `/tickets/{id_ticket}/estado`

```json
{ "estado": "en_espera", "motivo": "Falta que el proveedor envíe el repuesto" }
```

| `estado` | Quién | `motivo` |
|---|---|---|
| `en_proceso` | Técnico asignado, administrador | No se usa |
| `en_espera` | Técnico asignado, administrador | Obligatorio, 10 a 500 caracteres |
| `cancelado` | Solicitante si está abierto. Administrador si está abierto o asignado | Obligatorio, 10 a 500 caracteres |

Responde `200` con `estado`, `estado_sla` y `fecha_limite_solucion`. Otro valor de `estado` responde 400. Una transición no permitida responde 422 `TRANSICION_INVALIDA`.

### 21. POST `/tickets/{id_ticket}/solucion`

`{ "solucion": "Se restableció la clave y se comprobó el ingreso." }`, de 20 a 2.000 caracteres. Responde `200` con `estado`, `fecha_resolucion` y `estado_sla`. Error: 422 `TRANSICION_INVALIDA` si no está en proceso.

### 22. POST `/tickets/{id_ticket}/cierre`

`{ "calificacion": 5, "comentario_calificacion": "Muy rápido" }`. Solo el solicitante del ticket. Responde `200` con `estado` y `fecha_cierre`.

| Validación | Error |
|---|---|
| `calificacion` entera de 1 a 5 | 400 `DATOS_INVALIDOS` |
| Comentario de 10 a 500 caracteres si es 1 o 2 | 400 `DATOS_INVALIDOS` |
| Ticket resuelto | 422 `TRANSICION_INVALIDA` |

### 23. POST `/tickets/{id_ticket}/reapertura`

`{ "motivo": "Hoy volvió a pasar lo mismo" }`, de 10 a 500 caracteres. Solo el solicitante del ticket. Responde `200` con `estado`, `veces_reabierto` y `fecha_limite_solucion`. Errores: 422 `TRANSICION_INVALIDA` si no está resuelto y 422 `REGLA_INCUMPLIDA` si pasaron los 3 días hábiles.

### 24. POST `/tickets/{id_ticket}/comentarios`

`{ "contenido": "Ya lo reviso", "es_interno": false }`, de 1 a 2.000 caracteres. Responde `201` con el comentario. Errores: 403 `SIN_PERMISO` si un solicitante envía `es_interno` en `true` y 422 `TRANSICION_INVALIDA` si el ticket está cerrado o cancelado.

### 25. POST `/tickets/{id_ticket}/adjuntos`

`multipart/form-data` con el campo `archivo`, uno por petición. Responde `201` con el adjunto.

| Validación | Error |
|---|---|
| JPG, PNG o PDF según su contenido, hasta 5 MB | 400 `ARCHIVO_NO_PERMITIDO` |
| Menos de 5 archivos en el ticket | 422 `REGLA_INCUMPLIDA` |
| Ticket no cerrado ni cancelado | 422 `TRANSICION_INVALIDA` |

### 26. GET `/adjuntos/{id_adjunto}/descarga`

Responde `200` con el archivo, su tipo y el nombre original en `Content-Disposition`. Exige el mismo permiso que ver el ticket. Error: 404 `NO_ENCONTRADO`. La interfaz lo pide con la cabecera de autorización y luego lo abre, porque un enlace simple no la envía.

---

## 6. Activos

### 27. GET `/activos`

| Filtro | Valores |
|---|---|
| `busqueda` | Código, serial, marca o modelo |
| `id_tipo_activo`, `id_sede`, `id_usuario_asignado` | Identificador |
| `estado` | Uno o varios |
| `propios` | `true` para ver solo los que tengo a cargo |
| `orden` | `codigo_inventario` (predeterminado), `-creado_en` |

```json
{
  "datos": [
    {
      "id_activo": 2,
      "codigo_inventario": "ALT-PTL-0002",
      "tipo_activo": "Portátil",
      "marca": "HP",
      "modelo": "ProBook 440",
      "serial": "DEMO-PTL-002",
      "estado": "asignado",
      "sede": "Medellín",
      "responsable": "Paola Rentería"
    }
  ],
  "paginacion": { "pagina": 1, "limite": 20, "total": 420, "paginas": 21 }
}
```

El solicitante recibe solo los suyos.

### 28. POST `/activos`

```json
{
  "codigo_inventario": "ALT-PTL-0003",
  "id_tipo_activo": 2,
  "id_sede": 1,
  "marca": "Lenovo",
  "modelo": "ThinkPad E14",
  "serial": "PF3XK12A",
  "fecha_compra": "2027-01-20",
  "fecha_fin_garantia": "2030-01-20",
  "costo_compra": 3850000,
  "proveedor": "Tecnosuministros del Centro",
  "especificaciones": "16 GB de memoria, 512 GB SSD",
  "observaciones": null
}
```

Responde `201` con `id_activo`, `codigo_inventario` y `estado`. Son opcionales las fechas, el costo, el proveedor, las especificaciones y las observaciones.

| Validación | Error |
|---|---|
| Formato y prefijo que coincide con el tipo | 400 `DATOS_INVALIDOS` |
| Garantía no anterior a la compra | 400 `DATOS_INVALIDOS` |
| Código y serial únicos | 409 `DATO_DUPLICADO` |

### 29. GET `/activos/{id_activo}`

Responde `200` con todos los campos del activo, el `responsable` como objeto, y además:

```json
{
  "datos": {
    "id_activo": 2,
    "codigo_inventario": "ALT-PTL-0002",
    "estado": "asignado",
    "responsable": { "id_usuario": 4, "nombre_completo": "Paola Rentería" },
    "movimientos": [
      { "id_movimiento": 11, "tipo": "asignacion", "usuario_anterior": null, "usuario_nuevo": "Paola Rentería", "sede_anterior": null, "sede_nueva": null, "observacion": "Entrega con cargador", "autor": "Sandra Mejía", "creado_en": "2027-02-01T10:00:00-05:00" }
    ],
    "tickets": [
      { "id_ticket": 98, "codigo": "TK-000098", "titulo": "Pantalla parpadea", "estado": "cerrado" }
    ],
    "movimientos_permitidos": ["devolucion", "traslado", "reparacion"]
  }
}
```

Al solicitante responsable no se le envían `costo_compra`, `proveedor`, `movimientos`, `tickets` ni `movimientos_permitidos`. Error: 404 `NO_ENCONTRADO`.

### 30. PATCH `/activos/{id_activo}`

Acepta los campos de la creación, menos `id_sede`. Tampoco cambia `estado` ni responsable, que dependen de un movimiento. Responde `200` con el activo. Errores: 409 `DATO_DUPLICADO` y 422 `REGLA_INCUMPLIDA` si está dado de baja.

### 31. POST `/activos/{id_activo}/movimientos`

```json
{ "tipo": "asignacion", "id_usuario_nuevo": 4, "observacion": "Entrega con cargador" }
```

| `tipo` | Campos obligatorios |
|---|---|
| `asignacion` | `id_usuario_nuevo` |
| `traslado` | `id_sede_nueva` |
| `devolucion`, `reparacion`, `retorno_reparacion`, `baja` | `observacion`, de 5 a 500 caracteres |

Responde `201` con el movimiento y el nuevo `estado`.

| Situación | Error |
|---|---|
| `registro` enviado por el cliente | 400 `DATOS_INVALIDOS` |
| Movimiento no válido para el estado | 422 `TRANSICION_INVALIDA` |
| Usuario inactivo, o traslado a la misma sede | 422 `REGLA_INCUMPLIDA` |
| Un técnico intenta dar de baja | 403 `SIN_PERMISO` |
| El activo cambió mientras tanto | 409 `CONFLICTO_ESTADO` |

---

## 7. Artículos

### 32. GET `/articulos`

Filtros: `busqueda`, `id_categoria`, `estado` (solo T y A) y `orden` (`relevancia` si hay búsqueda, `-actualizado_en`, `-visitas`). Para las sugerencias se usa `limite=3`.

```json
{
  "datos": [
    { "id_articulo": 1, "titulo": "Cómo quitar un atasco de papel en la impresora de guías", "categoria": "Impresoras", "resumen": "Apaga la impresora y abre la tapa…", "estado": "publicado", "visitas": 41, "actualizado_en": "2027-01-28T15:00:00-05:00" }
  ],
  "paginacion": { "pagina": 1, "limite": 3, "total": 1, "paginas": 1 }
}
```

`resumen` son los primeros 160 caracteres.

### 33. POST `/articulos`

`{ "titulo": "…", "id_categoria": 2, "contenido": "…", "estado": "borrador" }`. `estado` puede ser `borrador` o `publicado`. Responde `201` con `id_articulo` y `estado`.

### 34. GET `/articulos/{id_articulo}`

Responde `200` con `titulo`, `contenido`, `id_categoria`, `categoria`, `autor`, `estado`, `visitas`, `creado_en` y `actualizado_en`. Suma una visita si está publicado. Un solicitante que pide un borrador recibe 404 `NO_ENCONTRADO`.

### 35. PATCH `/articulos/{id_articulo}`

Acepta `titulo`, `id_categoria`, `contenido` y `estado` (`borrador`, `publicado`, `archivado`). Responde `200` con el artículo.

---

## 8. Catálogos, prioridades y festivos

### 36. GET `/catalogos/{catalogo}`

`catalogo` puede ser `sedes`, `areas`, `categorias` o `tipos-activo`. Otro valor responde 404. Con `incluir_inactivos=true` (solo A) devuelve todos. Sin paginación.

```json
{ "datos": [ { "id_categoria": 2, "nombre": "Impresoras", "descripcion": "No imprime, atasco o tóner", "activo": true } ] }
```

### 37. POST `/catalogos/{catalogo}`

| Catálogo | Campos |
|---|---|
| `sedes` | `nombre`, `ciudad`, `direccion` opcional |
| `areas` | `nombre` |
| `categorias` | `nombre`, `descripcion` opcional |
| `tipos-activo` | `nombre`, `prefijo` de 3 letras |

Responde `201` con el registro. Error: 409 `DATO_DUPLICADO`.

### 38. PATCH `/catalogos/{catalogo}/{id}`

Los mismos campos y `activo`. Responde `200` con el registro. El `prefijo` no se cambia si ya hay activos de ese tipo: 422 `REGLA_INCUMPLIDA`.

### 39. GET `/prioridades`

```json
{ "datos": [ { "id_prioridad": 1, "nombre": "critica", "nivel": 1, "horas_respuesta": 1, "horas_solucion": 4 } ] }
```

### 40. PATCH `/prioridades/{id_prioridad}`

`{ "horas_respuesta": 2, "horas_solucion": 8 }`, enteros de 1 a 500. La respuesta no puede superar a la solución: 400 `DATOS_INVALIDOS`. Responde `200` con el registro.

### 41. GET `/festivos`

Filtro `anio`, por defecto el actual. Responde `{ "datos": [ { "fecha": "2027-03-22", "nombre": "San José" } ] }`.

### 42. POST `/festivos`

`{ "fecha": "2028-01-10", "nombre": "Reyes Magos" }`. Responde `201`. Error: 409 `DATO_DUPLICADO`.

### 43. DELETE `/festivos/{fecha}`

Responde `204`. Error: 404 `NO_ENCONTRADO`.

---

## 9. Notificaciones

### 44. GET `/notificaciones`

Filtro `sin_leer=true`. Orden fijo, de la más reciente a la más antigua.

```json
{
  "datos": [
    { "id_notificacion": 900, "mensaje": "TK-000118 fue resuelto. Confirma si quedó bien", "id_ticket": 118, "leida": false, "creado_en": "2027-02-01T10:42:00-05:00" }
  ],
  "paginacion": { "pagina": 1, "limite": 20, "total": 12, "paginas": 1 },
  "sin_leer": 3
}
```

La campana usa `limite=5` cada 60 segundos.

### 45. PATCH `/notificaciones/{id_notificacion}/lectura`

Sin cuerpo. Responde `204`. Si es de otra persona, 404 `NO_ENCONTRADO`.

### 46. PATCH `/notificaciones/lectura`

Sin cuerpo. Marca todas las propias. Responde `204`.

---

## 10. Reportes

### 47. GET `/reportes/resumen`

Parámetros: `desde` y `hasta` (obligatorios, máximo 366 días) e `id_sede` opcional.

```json
{
  "datos": {
    "tickets_creados": 298,
    "tickets_vencidos": 4,
    "cumplimiento_sla": 87.4,
    "horas_promedio_respuesta": 2.6,
    "horas_promedio_solucion": 11.2,
    "satisfaccion_promedio": 4.3,
    "tickets_por_estado": [ { "estado": "abierto", "cantidad": 12 } ],
    "tickets_por_categoria": [ { "categoria": "Acceso y contraseñas", "cantidad": 84 } ],
    "carga_por_tecnico": [ { "tecnico": "Camilo Ospina", "cantidad": 9 } ],
    "activos_por_estado": [ { "estado": "asignado", "cantidad": 331 } ]
  }
}
```

Los promedios sin datos valen `null`. `tickets_vencidos`, la carga y los activos muestran la situación actual y no dependen de las fechas. Error: 400 si `desde` es posterior a `hasta`.

### 48. GET `/reportes/tickets/exportacion`

Parámetros: `desde`, `hasta` e `id_sede`. Responde `200` con `text/csv; charset=utf-8`, separado por punto y coma y con marca BOM para Excel.

Columnas: `codigo`, `titulo`, `tipo`, `categoria`, `prioridad`, `estado`, `solicitante`, `sede`, `tecnico`, `codigo_inventario`, `creado_en`, `fecha_primera_respuesta`, `fecha_resolucion`, `cumplimiento_sla`, `calificacion`, `veces_reabierto`.

Error: 422 `REGLA_INCUMPLIDA` si supera 5.000 filas.

### 49. GET `/reportes/activos/exportacion`

Filtros opcionales `id_sede`, `id_tipo_activo` y `estado`. Mismo formato.

Columnas: `codigo_inventario`, `tipo_activo`, `marca`, `modelo`, `serial`, `estado`, `sede`, `responsable`, `fecha_compra`, `fecha_fin_garantia`, `costo_compra`, `proveedor`.

---

## 11. Salud

### 50. GET `/salud`

Respuesta `200`: `{ "datos": { "estado": "disponible", "base_datos": "conectada", "version": "1.0.0" } }`. Si MySQL no responde: 503 `SERVICIO_NO_DISPONIBLE`. No muestra detalles internos.

---

## 12. Relación con requisitos

| Requisito | Puntos de acceso | Requisito | Puntos de acceso |
|---|---|---|---|
| RF-01 | 3, 4, 5 | RF-14 | 15, 17, 20 |
| RF-02 | 1, 2 | RF-15 | 27, 28, 30 |
| RF-03 | 7, 13 | RF-16 | 31 |
| RF-04 | 8 a 13 | RF-17 | 29 |
| RF-05 | 16 | RF-18 | 27 |
| RF-06 | 15 | RF-19 | 33, 35 |
| RF-07 | 17 | RF-20 | 32, 34 |
| RF-08 | 14, 18 | RF-21 | 36 a 43 |
| RF-09 | 19, 20 | RF-22 | 44 a 46 |
| RF-10 | 24 | RF-23 | 47 |
| RF-11 | 25, 26 | RF-24 | 48, 49 |
| RF-12 | 21 | RF-25 | Todos |
| RF-13 | 22, 23 | | |

El perfil (6) apoya a RF-01 y la salud (50) a la operación.
