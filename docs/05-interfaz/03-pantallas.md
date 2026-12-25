# Especificación de pantallas

> Setto · 20 pantallas · Versión 1.0 · 24 de diciembre de 2026

Los bocetos muestran contenido y orden, no medidas. Colores y tamaños están en [Identidad y usabilidad](01-identidad-y-usabilidad.md). Las rutas de API llevan el prefijo `/api/v1`.

---

## 1. Componentes reutilizables

Se construyen una vez en `componentes/comunes/` y se usan en todas las pantallas.

| Componente | Qué hace | Propiedades principales |
|---|---|---|
| `PlantillaPrincipal` | Menú lateral, barra superior o barra inferior | Contenido |
| `PlantillaAcceso` | Tarjeta centrada con logo | `titulo`, contenido |
| `EncabezadoPagina` | Título, ruta y acciones | `titulo`, `acciones` |
| `CampoFormulario` | Etiqueta, control, ayuda y error | `nombre`, `etiqueta`, `tipo`, `error`, `ayuda` |
| `BotonAccion` | Botón con estado de carga | `texto`, `variante`, `cargando`, `alPulsar` |
| `EtiquetaEstado` | Estado con color y texto | `valor`, `contexto` |
| `EtiquetaPrioridad` | Prioridad con ícono | `valor` |
| `SemaforoSla` | Estado del SLA y tiempo restante | `estado_sla`, `fecha_limite` |
| `TablaDatos` | Tabla en escritorio y tarjetas en móvil | `columnas`, `filas`, `alElegir` |
| `BarraFiltros` | Filtros que se reflejan en la dirección | `campos`, `valores`, `alCambiar` |
| `Paginacion` | Cambio de página y total | `pagina`, `total`, `limite`, `alCambiar` |
| `EstadoCarga` | Siluetas mientras llegan los datos | `lineas` |
| `EstadoVacio` | Mensaje y acción cuando no hay datos | `titulo`, `texto`, `accion` |
| `EstadoError` | Mensaje y botón para reintentar | `mensaje`, `alReintentar` |
| `VentanaConfirmacion` | Confirma acciones definitivas | `titulo`, `texto`, `alConfirmar` |
| `MensajeFlotante` | Confirmación breve | `texto`, `tipo` |
| `SelectorUsuario` | Busca personas por nombre | `rol`, `alElegir` |
| `CargadorArchivos` | Elige archivos o toma una foto | `archivos`, `maximo`, `alCambiar` |
| `CampanaAvisos` | Cantidad sin leer y últimos avisos | — |
| `TarjetaIndicador` | Cifra con título | `titulo`, `valor`, `unidad` |

**Componentes propios de un módulo:** `LineaTiempo`, `FormularioComentario`, `PreguntasImpacto`, `SugerenciasArticulos`, `VentanaAsignar`, `VentanaCalificar`, `VentanaMovimiento`, `HistoriaActivo`, `EtiquetaQr` y `GraficoBarras`.

### 1.1 Estados obligatorios

Toda pantalla que carga datos maneja cuatro situaciones:

| Estado | Qué se muestra |
|---|---|
| Cargando | `EstadoCarga` |
| Vacío | `EstadoVacio` con una acción útil |
| Error | `EstadoError` con botón "Reintentar" |
| Con datos | El contenido |

---

## 2. Acceso

### P01 Inicio de sesión

```
┌────────────────────────────────┐
│             Setto              │
│     Pide, sigue y resuelve     │
│                                │
│ Correo corporativo             │
│ [ nombre@altavela.com.co     ] │
│ Contraseña                     │
│ [ ••••••••••••        Mostrar] │
│                                │
│ (!) Correo o contraseña        │
│     incorrectos                │
│                                │
│ [           Entrar           ] │
│                                │
│ ¿No tienes cuenta? Regístrate  │
│ ¿Olvidaste tu contraseña?      │
│ Llama a TI, extensión 200      │
└────────────────────────────────┘
```

| Aspecto | Detalle |
|---|---|
| Datos | `correo`, `contrasena` |
| Acciones | Entrar: `POST /autenticacion/inicio-sesion` |
| Validaciones | Ambos obligatorios. El error general no dice cuál falló |
| Después | P04, el destino recordado, o P03 si el cambio es obligatorio |
| Colores | Fondo azul, tarjeta blanca, botón azul y enlaces verdes |

### P02 Registro

```
┌──────────────────────────────────────────────┐
│ Crea tu cuenta                               │
│                                              │
│ Nombres *              Apellidos *           │
│ [                    ] [                   ] │
│ Cédula *               Fecha de nacimiento * │
│ [                    ] [ dd/mm/aaaa        ] │
│  Las usamos para verificar tu identidad      │
│  cuando llames a TI                          │
│ Correo corporativo *   Teléfono *            │
│ [                    ] [                   ] │
│ Sede *                 Área *                │
│ [ Elige una        ▾ ] [ Elige una       ▾ ] │
│ Contraseña *           Repite la contraseña *│
│ [                    ] [                   ] │
│  10 caracteres o más, con letra y número     │
│                                              │
│ [ ] Autorizo el tratamiento de mis datos     │
│     personales. Leer la política             │
│                                              │
│            Cancelar      [ Crear cuenta ]    │
└──────────────────────────────────────────────┘
```

| Aspecto | Detalle |
|---|---|
| Datos | `nombres`, `apellidos`, `numero_documento`, `fecha_nacimiento`, `correo`, `telefono`, `id_sede`, `id_area`, `contrasena`, `acepta_politica` |
| Acciones | Cargar listas: `GET /autenticacion/opciones-registro`. Crear: `POST /autenticacion/registro` |
| Validaciones | Las de la [sección 10 de reglas](../02-requisitos/03-reglas-negocio-y-flujos.md#10-validaciones-de-datos). La repetición se compara solo en la interfaz |
| Después | Mensaje "Recibimos tu registro. La coordinación de TI lo aprobará en un día hábil" |
| Móvil | Una columna |

### P03 Cambiar contraseña

```
┌────────────────────────────────┐
│ Cambia tu contraseña           │
│ Entraste con una temporal.     │
│ Crea una propia para seguir.   │
│                                │
│ Contraseña actual              │
│ [                            ] │
│ Contraseña nueva               │
│ [                            ] │
│ Repite la nueva                │
│ [                            ] │
│ [ ] Autorizo el tratamiento    │
│     de mis datos personales    │
│                                │
│ [           Guardar          ] │
└────────────────────────────────┘
```

| Aspecto | Detalle |
|---|---|
| Datos | `contrasena_actual`, `contrasena_nueva`, `acepta_politica` si aún no la aceptó |
| Acciones | Guardar: `POST /autenticacion/cambiar-contrasena` |
| Después | P04 con confirmación. Las demás sesiones se cierran |
| Variante | Desde "Mi perfil" no aparece el mensaje de temporal y hay botón "Cancelar" |

---

## 3. Inicio

### P04 Inicio

**Solicitante**

```
┌──────────────────────────────────────────────┐
│ Hola, Paola              [ + Nuevo ticket ]  │
├──────────────────────────────────────────────┤
│ Necesitan tu respuesta                       │
│ ┌──────────────────────────────────────────┐ │
│ │ TK-000118 Cambio de tóner     [Resuelto] │ │
│ │ ¿Quedó bien?            [ Revisar ]      │ │
│ └──────────────────────────────────────────┘ │
│ Mis tickets activos                          │
│ TK-000121 No puedo entrar…       [Asignado]  │
│ Mis equipos: 1            Ver artículos →    │
└──────────────────────────────────────────────┘
```

**Técnico y administrador**

```
┌──────────────────────────────────────────────┐
│ Hola, Camilo             [ + Nuevo ticket ]  │
├───────────┬───────────┬───────────┬──────────┤
│ Vencidos  │Por vencer │ Míos      │ Sin      │
│    1      │    2      │    5      │ asignar 3│
├───────────┴───────────┴───────────┴──────────┤
│ Atiende primero                              │
│ (▲) TK-000119 Computador lento   [Vencido]   │
│ (◷) TK-000121 No puedo entrar… [Por vencer]  │
│ Sin asignar                                  │
│ TK-000123 No imprime la guía  [Tomar ticket] │
└──────────────────────────────────────────────┘
```

| Aspecto | Detalle |
|---|---|
| Datos | Tickets del rol, ordenados por fecha límite |
| Acciones | `GET /tickets`, `GET /activos`, `PATCH /tickets/{id_ticket}/asignacion` |
| Vacío | Solicitante: "No tienes tickets activos. Si algo falla, estamos para ayudarte". Técnico: "Todo al día" |
| Administrador | Agrega "Cuentas por aprobar" cuando existen |

---

## 4. Tickets

### P05 Lista de tickets

```
┌────────────────────────────────────────────────────────────────┐
│ Tickets                                     [ + Nuevo ticket ] │
│ [ Buscar por código o título      ] [Estado ▾] [Prioridad ▾]   │
│ [Categoría ▾] [Técnico ▾] [Sede ▾] [ ] Vencidos   Limpiar      │
├──────────┬──────────────────┬──────────┬────────┬──────┬───────┤
│ Código   │ Título           │ Estado   │Priorid.│ SLA  │Técnico│
├──────────┼──────────────────┼──────────┼────────┼──────┼───────┤
│TK-000119 │Computador lento  │En proceso│ Baja   │▲ Venc│Camilo │
│TK-000123 │No imprime la guía│Abierto   │ Alta   │✓ 9 h │ —     │
├──────────┴──────────────────┴──────────┴────────┴──────┴───────┤
│ 1 a 20 de 86                               ‹  1  2  3  4  5 ›  │
└────────────────────────────────────────────────────────────────┘
```

| Aspecto | Detalle |
|---|---|
| Datos | `codigo`, `titulo`, `estado`, `prioridad`, `estado_sla`, `fecha_limite_solucion`, `tecnico` |
| Acciones | `GET /tickets`. Tomar desde la fila: `PATCH /tickets/{id_ticket}/asignacion` |
| Orden | Técnico y administrador: fecha límite. Solicitante: más recientes |
| Solicitante | Sin filtros de técnico ni sede |
| Vacío | "No hay tickets con estos filtros" y "Limpiar filtros" |
| Móvil | Tarjetas con código, título, estado y semáforo. Los filtros abren un panel |

### P06 Nuevo ticket

```
┌──────────────────────────────────────────────┐
│ ¿Qué necesitas?                              │
│ Resúmelo en una frase *                      │
│ [ No imprime la guía de despacho           ] │
│ ┌ Esto podría ayudarte ────────────────────┐ │
│ │ • Cómo quitar un atasco de papel…        │ │
│ └──────────────────────────────────────────┘ │
│ Es  (•) Algo que falla  ( ) Algo nuevo       │
│ Categoría *            Equipo (opcional)     │
│ [ Impresoras       ▾ ] [ ALT-IMP-0001    ▾ ] │
│ Cuéntanos qué pasa *                         │
│ [                                          ] │
│                                    0 / 2000  │
│ ¿A quién afecta? *                           │
│ ( ) Solo a mí  (•) A mi equipo o área        │
│ ( ) A toda la sede o la empresa              │
│ ¿Puedes seguir trabajando? *                 │
│ ( ) Sí, sin problema  ( ) Con dificultad     │
│ (•) No puedo trabajar                        │
│ Archivos  [ Elegir ] [ Tomar foto ]          │
│ Hasta 5 archivos JPG, PNG o PDF de 5 MB      │
│              Cancelar   [ Enviar solicitud ] │
└──────────────────────────────────────────────┘
```

| Aspecto | Detalle |
|---|---|
| Datos | `titulo`, `tipo`, `id_categoria`, `id_activo`, `descripcion`, `impacto`, `urgencia`, archivos y, para TI, `id_solicitante` |
| Acciones | `GET /catalogos/categorias`, `GET /activos`, `GET /articulos?busqueda=`, `POST /tickets`, `POST /tickets/{id_ticket}/adjuntos` |
| Sugerencias | Desde 8 caracteres, medio segundo después de escribir. Se abren en ventana sin perder el formulario |
| Técnico y administrador | Campo adicional "¿Quién lo necesita?" con `SelectorUsuario` |
| Desde un equipo | Llega con `?id_activo=` y el equipo ya elegido |
| Después | P07 con el mensaje del código y la fecha máxima |
| Sin conexión | Conserva lo escrito y ofrece reintentar |

### P07 Detalle de ticket

```
┌──────────────────────────────────────────────────────────────┐
│ ‹ Tickets                                                    │
│ TK-000121 · No puedo entrar al sistema de pedidos            │
│ [En proceso] [Media]      [ Poner en espera ] [ Resolver ]   │
├────────────────────────────────────────┬─────────────────────┤
│ Conversación                           │ Tiempo              │
│                                        │ ◷ Por vencer        │
│ ● Paola creó el ticket    1 feb, 9:00  │ Antes del 3 feb,    │
│   "Desde ayer no me recibe la clave"   │ 9:00 a. m.          │
│   captura.png                          ├─────────────────────┤
│ ● Asignado a Sandra       1 feb, 9:20  │ Solicitante         │
│ ● Sandra comentó          1 feb, 9:45  │ Paola Rentería      │
│   "¿Te aparece algún código?"          │ Comercial, Medellín │
│ ▒ Nota interna · Sandra   1 feb, 9:50  ├─────────────────────┤
│ ▒ "Ya van tres casos hoy"              │ Técnico             │
│                                        │ Sandra Mejía        │
│ [ Escribe un comentario…             ] │ [Reasignar]         │
│ [ ] Nota interna  Adjuntar  [Enviar]   │ Equipo: —           │
│                                        │ [Clasificar]        │
└────────────────────────────────────────┴─────────────────────┘
```

| Aspecto | Detalle |
|---|---|
| Datos | `GET /tickets/{id_ticket}` |
| Línea de tiempo | Une comentarios, adjuntos e historial por fecha |
| Estados | Cargando, sin permiso o inexistente (P20) y conflicto (recarga con aviso) |
| Móvil | El panel de tiempo sube arriba. Las acciones quedan fijas abajo |

**Acciones según estado y rol**

| Estado | Solicitante | Técnico asignado | Administrador |
|---|---|---|---|
| Abierto | Cancelar | Tomar ticket (cualquier técnico) | Asignar, clasificar, cancelar |
| Asignado | — | Iniciar atención, clasificar | Reasignar, iniciar, clasificar, cancelar |
| En proceso | — | Poner en espera, resolver, clasificar | Las mismas y reasignar |
| En espera | — | Retomar, clasificar | Las mismas y reasignar |
| Resuelto | Sí quedó resuelto, no sigue fallando | — | — |
| Cerrado o cancelado | — | — | — |

| Acción | Ventana | Punto de acceso |
|---|---|---|
| Asignar o reasignar | `VentanaAsignar`: técnicos con carga y "Sugerido" | `GET /tecnicos/carga` y `PATCH /tickets/{id_ticket}/asignacion` |
| Clasificar | Categoría y las dos preguntas | `PATCH /tickets/{id_ticket}/clasificacion` |
| Iniciar, esperar, retomar o cancelar | Motivo en espera y cancelación | `PATCH /tickets/{id_ticket}/estado` |
| Resolver | Texto de la solución | `POST /tickets/{id_ticket}/solucion` |
| Quedó resuelto | `VentanaCalificar`: 1 a 5 y comentario | `POST /tickets/{id_ticket}/cierre` |
| Sigue fallando | Motivo | `POST /tickets/{id_ticket}/reapertura` |
| Comentar | En la misma pantalla | `POST /tickets/{id_ticket}/comentarios` |
| Adjuntar | `CargadorArchivos` | `POST /tickets/{id_ticket}/adjuntos` |
| Abrir archivo | Descarga | `GET /adjuntos/{id_adjunto}/descarga` |

---

## 5. Activos

### P08 Lista de activos

```
┌──────────────────────────────────────────────────────────────┐
│ Activos                                 [ + Registrar ]      │
│ [ Código, serial o modelo  ] [Tipo ▾] [Estado ▾] [Sede ▾]    │
├──────────────┬───────────┬────────────────┬────────┬─────────┤
│ Código       │ Tipo      │ Equipo         │ Estado │ A cargo │
├──────────────┼───────────┼────────────────┼────────┼─────────┤
│ ALT-PTL-0002 │ Portátil  │ HP ProBook 440 │Asignado│ Paola R.│
│ ALT-MON-0001 │ Monitor   │ LG 24MR400     │Disponib│ —       │
└──────────────┴───────────┴────────────────┴────────┴─────────┘
```

| Aspecto | Detalle |
|---|---|
| Acciones | `GET /activos` |
| Solicitante | Se titula "Mis equipos", en tarjetas con "Reportar problema" y sin filtros |
| Vacío | Solicitante: "No tienes equipos a cargo". TI: "No hay equipos con estos filtros" |

### P09 Formulario de activo

```
┌──────────────────────────────────────────────┐
│ Registrar activo                             │
│ Tipo *                 Código *              │
│ [ Portátil         ▾ ] [ ALT-PTL-          ] │
│ Marca *                Modelo *              │
│ [                    ] [                   ] │
│ Serial *               Sede *                │
│ [                    ] [ Principal       ▾ ] │
│ Fecha de compra        Fin de garantía       │
│ [ dd/mm/aaaa         ] [ dd/mm/aaaa        ] │
│ Costo (COP)            Proveedor             │
│ [                    ] [                   ] │
│ Especificaciones                             │
│ [                                          ] │
│ Observaciones                                │
│ [                                          ] │
│                 Cancelar      [ Guardar ]    │
└──────────────────────────────────────────────┘
```

| Aspecto | Detalle |
|---|---|
| Acciones | `GET /catalogos/tipos-activo`, `GET /catalogos/sedes`, `POST /activos`, `PATCH /activos/{id_activo}` |
| Ayuda | Al elegir el tipo se completa el prefijo del código |
| Al editar | La sede no se cambia aquí, sino con un traslado |

### P10 Hoja de vida del activo

```
┌──────────────────────────────────────────────────────────────┐
│ ‹ Activos                                                    │
│ ALT-PTL-0002 · HP ProBook 440     [Asignado]                 │
│             [ Editar ] [ Etiqueta QR ] [ Registrar movimiento ]│
├───────────────────────────────┬──────────────────────────────┤
│ A cargo de Paola Rentería     │ Historia                     │
│ Sede Medellín                 │ ● 1 feb  Asignado a Paola    │
│ Serial DEMO-PTL-002           │   por Sandra Mejía           │
│ Garantía hasta 30 ago 2027    │ ● 28 ene Registrado          │
├───────────────────────────────┴──────────────────────────────┤
│ Tickets de este equipo                                       │
│ TK-000098 Pantalla parpadea                       [Cerrado]  │
└──────────────────────────────────────────────────────────────┘
```

| Aspecto | Detalle |
|---|---|
| Acciones | `GET /activos/{id_activo}`, `POST /activos/{id_activo}/movimientos` |
| `VentanaMovimiento` | Muestra solo los movimientos válidos y pide usuario, sede u observación según el caso. La baja exige confirmar |
| `EtiquetaQr` | Vista de impresión de 50 × 30 mm con código y QR hacia esta pantalla |
| Solicitante | Ve datos y "Reportar problema". No ve costo, proveedor, historia ni otros tickets |

---

## 6. Artículos

### P11 Lista de artículos

```
┌──────────────────────────────────────────────┐
│ Artículos de ayuda         [ + Escribir ]    │
│ [ ¿Qué quieres resolver?     ] [Categoría ▾] │
├──────────────────────────────────────────────┤
│ Cómo quitar un atasco de papel en la…        │
│ Impresoras · Actualizado 28 ene · 41 visitas │
├──────────────────────────────────────────────┤
│ Qué hacer si olvidaste tu contraseña         │
│ Acceso y contraseñas · 20 ene · 87 visitas   │
└──────────────────────────────────────────────┘
```

| Aspecto | Detalle |
|---|---|
| Acciones | `GET /articulos`, `GET /catalogos/categorias` |
| TI | Botón "Escribir" y filtro por estado |
| Vacío | "No encontramos guías sobre eso" y "Crear un ticket" |

### P12 Artículo

```
┌──────────────────────────────────────────────┐
│ ‹ Artículos                       [ Editar ] │
│ Qué hacer si olvidaste tu contraseña         │
│ Camilo Ospina · Actualizado 20 ene 2027      │
│                                              │
│ 1. Llama a la extensión 200…                 │
│ 2. Ten a la mano tu cédula…                  │
│                                              │
│ ¿No se resolvió?       [ Crear un ticket ]   │
└──────────────────────────────────────────────┘
```

| Aspecto | Detalle |
|---|---|
| Acciones | `GET /articulos/{id_articulo}` |
| Contenido | Texto plano que respeta los saltos de línea. No interpreta HTML |
| TI | Ve el estado y "Editar" |

### P13 Formulario de artículo

```
┌──────────────────────────────────────────────┐
│ Escribir artículo                            │
│ Título *                                     │
│ [                                          ] │
│ Categoría *                                  │
│ [ Elige una                              ▾ ] │
│ Contenido *                                  │
│ [                                          ] │
│ [                                          ] │
│                                  0 / 10000   │
│ Estado: Borrador                             │
│  Archivar   Guardar borrador   [ Publicar ]  │
└──────────────────────────────────────────────┘
```

| Aspecto | Detalle |
|---|---|
| Acciones | `POST /articulos`, `PATCH /articulos/{id_articulo}` |
| Validaciones | Título de 8 a 150 caracteres y contenido de 50 a 10.000 |
| "Archivar" | Solo al editar |

---

## 7. Reportes

### P14 Tablero y reportes

```
┌──────────────────────────────────────────────────────────────┐
│ Reportes   Desde [01/02/2027] Hasta [28/02/2027] [Sede ▾]    │
│                          [ Exportar tickets ▾ ]              │
├────────────┬────────────┬────────────┬────────────┬──────────┤
│ Creados    │ Vencidos   │ Cumplimto. │ Solución   │ Calific. │
│    298     │     4      │    87 %    │   11,2 h   │  4,3 / 5 │
├────────────┴────────────┴─┬──────────┴────────────┴──────────┤
│ Por estado                │ Por categoría                    │
│ Abierto     ███        12 │ Contraseñas  ██████████      84  │
│ En proceso  █████      21 │ Impresoras   ████████        67  │
│ Cerrado     ████████  240 │ Red          ██████          52  │
├───────────────────────────┼──────────────────────────────────┤
│ Carga por técnico         │ Activos por estado               │
│ Camilo Ospina  9          │ Asignado     331                 │
│ Sandra Mejía   6          │ Disponible    52                 │
└───────────────────────────┴──────────────────────────────────┘
```

Los valores del boceto son de ejemplo.

| Aspecto | Detalle |
|---|---|
| Acciones | `GET /reportes/resumen`, `GET /reportes/tickets/exportacion`, `GET /reportes/activos/exportacion` |
| Rango inicial | Mes actual. Máximo un año |
| Gráficos | `GraficoBarras` con la barra de progreso de Bootstrap, siempre con el número escrito |
| Técnico | No ve los botones de exportar |
| Vacío | Guiones y "No hay tickets en este rango" |

---

## 8. Administración

### P15 Lista de usuarios

```
┌──────────────────────────────────────────────────────────────┐
│ Usuarios                                  [ + Crear usuario ]│
│ [ Nombre o correo      ] [Rol ▾] [Sede ▾] [Estado ▾]         │
├──────────────────┬─────────────┬───────────┬─────────┬───────┤
│ Nombre           │ Rol         │ Sede      │ Estado  │       │
├──────────────────┼─────────────┼───────────┼─────────┼───────┤
│ Natalia Rojas    │ Solicitante │ Principal │Pendiente│Aprobar│
│ Camilo Ospina    │ Técnico     │ Principal │ Activo  │Editar │
└──────────────────┴─────────────┴───────────┴─────────┴───────┘
```

| Aspecto | Detalle |
|---|---|
| Acciones | `GET /usuarios`, `PATCH /usuarios/{id_usuario}/estado` |
| Orden | Primero los pendientes, luego por apellidos |

### P16 Formulario de usuario

```
┌──────────────────────────────────────────────┐
│ Editar usuario                    [ Activo ] │
│ Nombres *              Apellidos *           │
│ [ Camilo             ] [ Ospina            ] │
│ Cédula *               Fecha de nacimiento * │
│ [ 1000000002         ] [ 25/08/1993        ] │
│ Correo *               Teléfono *            │
│ [ camilo.ospina@…    ] [ 3000000002        ] │
│ Rol *        Sede *           Área *         │
│ [Técnico ▾]  [Principal ▾]    [Tecnología ▾] │
│                                              │
│ Restablecer contraseña   Desactivar cuenta   │
│                 Cancelar      [ Guardar ]    │
└──────────────────────────────────────────────┘
```

| Aspecto | Detalle |
|---|---|
| Acciones | `GET /usuarios/{id_usuario}`, `POST /usuarios`, `PATCH /usuarios/{id_usuario}`, `PATCH /usuarios/{id_usuario}/estado`, `POST /usuarios/{id_usuario}/restablecer-contrasena` |
| Al crear | El sistema genera una contraseña temporal y la muestra una sola vez con botón "Copiar" |
| Restablecer | Recuerda verificar cédula y fecha de nacimiento antes de confirmar |
| Impedimentos | "Tiene 2 equipos a cargo. Regístralos como devueltos primero" |

### P17 Configuración

```
┌──────────────────────────────────────────────────────────────┐
│ Configuración                                                │
│ [Sedes][Áreas][Categorías][Tipos de activo][Tiempos][Festivos]│
├──────────────────────────────────────────────────────────────┤
│ Tiempos de atención, en horas hábiles                        │
│ Prioridad      Primera respuesta      Solución               │
│ Crítica        [ 1  ]                 [ 4  ]                 │
│ Alta           [ 2  ]                 [ 10 ]                 │
│ Media          [ 4  ]                 [ 20 ]                 │
│ Baja           [ 10 ]                 [ 50 ]                 │
│ Los cambios aplican solo a tickets nuevos      [ Guardar ]   │
└──────────────────────────────────────────────────────────────┘
```

| Aspecto | Detalle |
|---|---|
| Sedes, áreas, categorías y tipos | Tabla con crear, editar y activar o desactivar: `GET`, `POST` y `PATCH /catalogos/{catalogo}/{id}` |
| Tiempos | `GET /prioridades`, `PATCH /prioridades/{id_prioridad}` |
| Festivos | Lista por año: `GET`, `POST` y `DELETE /festivos/{fecha}` |

---

## 9. Personal y sistema

### P18 Mi perfil

```
┌──────────────────────────────────────────────┐
│ Mi perfil                                    │
│ Paola Rentería                               │
│ paola.renteria@altavela.com.co               │
│ Cédula 1000000004 · Nacimiento 3 nov 1996    │
│ Área Comercial                               │
│ Teléfono *             Sede *                │
│ [ 3000000004         ] [ Medellín        ▾ ] │
│ ¿Otro dato está mal? Llama a la ext. 200     │
│ [ Cambiar contraseña ]        [ Guardar ]    │
│ [ Cerrar sesión ]                            │
└──────────────────────────────────────────────┘
```

| Aspecto | Detalle |
|---|---|
| Acciones | `GET /autenticacion/perfil`, `PATCH /autenticacion/perfil`, `POST /autenticacion/cierre-sesion` |

### P19 Avisos

```
┌──────────────────────────────────────────────┐
│ Avisos                 Marcar todos leídos   │
├──────────────────────────────────────────────┤
│ ● TK-000118 fue resuelto. Confirma si…  10:42│
│ ○ Nuevo comentario en TK-000121         Ayer │
└──────────────────────────────────────────────┘
```

| Aspecto | Detalle |
|---|---|
| Acciones | `GET /notificaciones`, `PATCH /notificaciones/{id_notificacion}/lectura`, `PATCH /notificaciones/lectura` |
| Vacío | "Estás al día" |
| Lectura | Los no leídos se distinguen por punto lleno y negrita, no solo por color |

### P20 Error

```
┌────────────────────────────────┐
│               ⚠                │
│   No encontramos esta página   │
│  Puede que la dirección haya   │
│  cambiado o esté mal escrita.  │
│                                │
│       [ Volver al inicio ]     │
│     ¿Sigue fallando? Ext. 200  │
└────────────────────────────────┘
```

| Variante | Título | Acción |
|---|---|---|
| Dirección inexistente (404) | No encontramos esta página | Volver al inicio |
| Registro inexistente o ajeno (404) | No encontramos lo que buscas | Volver a la lista |
| Sin permiso (403) | No tienes permiso para ver esto | Volver al inicio |
| Falla del servidor (500) | Algo falló de nuestro lado | Reintentar. Muestra `id_peticion` |
| Sin conexión | No hay conexión | Reintentar |

---

## 10. Informe de errores en formularios

Los formularios largos (P02, P06, P09 y P16) muestran un resumen al enviar con errores:

```
┌──────────────────────────────────────────────┐
│ (!) Revisa 2 campos                          │
│  • Correo: usa tu correo @altavela.com.co    │
│  • Teléfono: escribe los 10 dígitos          │
└──────────────────────────────────────────────┘
```

Cada línea lleva al campo. El foco pasa al resumen para que los lectores de pantalla lo anuncien. El campo se marca con borde rojo, ícono y texto.

## 11. Pantallas por historia

| Historias | Pantallas |
|---|---|
| HU-01, HU-02, HU-03 | P01, P02, P03, P18, P20 |
| HU-04 | P15, P16 |
| HU-05, HU-11, HU-20 | P06, P07, P11, P12 |
| HU-06, HU-14 | P04, P05 |
| HU-07 a HU-13 | P07 |
| HU-15, HU-16, HU-17, HU-18 | P08, P09, P10 |
| HU-19 | P11, P12, P13 |
| HU-21 | P17 |
| HU-22 | P19 |
| HU-23, HU-24 | P14 |
| HU-25 | Todas |
