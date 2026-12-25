# Mapa de navegación

> Setto · Versión 1.0 · 24 de diciembre de 2026

## 1. Tipo de estructura

La navegación es **jerárquica con enlaces cruzados** (estructura compuesta). Hay un árbol principal de secciones y atajos entre elementos relacionados: del ticket al equipo, del equipo a sus tickets y del aviso al ticket.

| Dato | Valor |
|---|---|
| Pantallas totales | 20 |
| Secciones | 9 |
| Profundidad máxima | 3 niveles |
| Pasos para crear un ticket desde el inicio | 1 |

## 2. Árbol de la versión web

```mermaid
flowchart TD
    R((Setto)) --> AC[Acceso]
    R --> P04[P04 Inicio]
    AC --> P01[P01 Inicio de sesión]
    AC --> P02[P02 Registro]
    AC --> P03[P03 Cambiar contraseña]

    P04 --> TI[Tickets]
    P04 --> IN[Activos]
    P04 --> KB[Artículos]
    P04 --> RE[Reportes]
    P04 --> AD[Administración]
    P04 --> PE[Personal]
    P04 --> SI[Sistema]

    TI --> P05[P05 Lista de tickets]
    P05 --> P06[P06 Nuevo ticket]
    P05 --> P07[P07 Detalle de ticket]
    IN --> P08[P08 Lista de activos]
    P08 --> P09[P09 Formulario de activo]
    P08 --> P10[P10 Hoja de vida del activo]
    KB --> P11[P11 Lista de artículos]
    P11 --> P12[P12 Artículo]
    P11 --> P13[P13 Formulario de artículo]
    RE --> P14[P14 Tablero y reportes]
    AD --> P15[P15 Lista de usuarios]
    P15 --> P16[P16 Formulario de usuario]
    AD --> P17[P17 Configuración]
    PE --> P18[P18 Mi perfil]
    PE --> P19[P19 Avisos]
    SI --> P20[P20 Error]

    P07 -. equipo .-> P10
    P10 -. ticket relacionado .-> P07
    P10 -. reportar problema .-> P06
    P06 -. sugerencia .-> P12
    P19 -. aviso .-> P07
    P19 -. cuenta pendiente .-> P15
```

## 3. Secciones y pantallas

| Sección | Pantallas | Cantidad | Visible para |
|---|---|---:|---|
| Acceso | P01, P02, P03 | 3 | Visitantes. P03, usuarios con sesión |
| Inicio | P04 | 1 | Todos, con contenido según el rol |
| Tickets | P05, P06, P07 | 3 | Todos |
| Activos | P08, P09, P10 | 3 | Todos. P09, técnicos y administradores |
| Artículos | P11, P12, P13 | 3 | Todos. P13, técnicos y administradores |
| Reportes | P14 | 1 | Técnicos y administradores |
| Administración | P15, P16, P17 | 3 | Administradores |
| Personal | P18, P19 | 2 | Todos |
| Sistema | P20 | 1 | Todos |
| **Total** | | **20** | |

## 4. Direcciones

| Pantalla | Dirección | Requiere sesión | Roles |
|---|---|:---:|---|
| P01 | `/iniciar-sesion` | No | — |
| P02 | `/registro` | No | — |
| P03 | `/cambiar-contrasena` | Sí | Todos |
| P04 | `/inicio` | Sí | Todos |
| P05 | `/tickets` | Sí | Todos |
| P06 | `/tickets/nuevo` | Sí | Todos |
| P07 | `/tickets/:id_ticket` | Sí | Todos |
| P08 | `/activos` | Sí | Todos |
| P09 | `/activos/nuevo` y `/activos/:id_activo/editar` | Sí | Técnico, administrador |
| P10 | `/activos/:id_activo` | Sí | Todos |
| P11 | `/articulos` | Sí | Todos |
| P12 | `/articulos/:id_articulo` | Sí | Todos |
| P13 | `/articulos/nuevo` y `/articulos/:id_articulo/editar` | Sí | Técnico, administrador |
| P14 | `/reportes` | Sí | Técnico, administrador |
| P15 | `/usuarios` | Sí | Administrador |
| P16 | `/usuarios/nuevo` y `/usuarios/:id_usuario/editar` | Sí | Administrador |
| P17 | `/configuracion` | Sí | Administrador |
| P18 | `/perfil` | Sí | Todos |
| P19 | `/avisos` | Sí | Todos |
| P20 | `/error` y cualquier dirección inexistente | No | — |

La dirección `/` lleva a `/inicio` si hay sesión, o a `/iniciar-sesion` si no la hay.

## 5. Reglas de recorrido

```mermaid
flowchart TD
    A([Abre una dirección]) --> B{¿Requiere sesión?}
    B -- No --> C[Mostrar pantalla]
    B -- Sí --> D{¿Hay sesión válida?}
    D -- No --> E[P01, recordando el destino] --> F[Al entrar, volver al destino]
    D -- Sí --> G{¿Cambio obligatorio pendiente?}
    G -- Sí --> H[P03]
    G -- No --> I{¿El rol tiene permiso?}
    I -- No --> J[P20 Sin permiso]
    I -- Sí --> C
```

Recordar el destino es indispensable para el código QR: al escanear sin sesión, la persona entra y llega al equipo.

## 6. Menú de la versión web

```
┌──────────────────────────────────────────────────────────────┐
│ Setto                  [+ Nuevo ticket]      Avisos 3   PR ▾ │
├───────────────┬──────────────────────────────────────────────┤
│ Inicio        │                                              │
│ Tickets       │                                              │
│ Activos       │            Contenido de la pantalla          │
│ Artículos     │                                              │
│ Reportes      │                                              │
│ Usuarios      │                                              │
│ Configuración │                                              │
└───────────────┴──────────────────────────────────────────────┘
```

| Opción | Solicitante | Técnico | Administrador |
|---|:---:|:---:|:---:|
| Inicio | ✔ | ✔ | ✔ |
| Tickets | "Mis tickets" | ✔ | ✔ |
| Activos | "Mis equipos" | ✔ | ✔ |
| Artículos | ✔ | ✔ | ✔ |
| Reportes | — | ✔ | ✔ |
| Usuarios | — | — | ✔ |
| Configuración | — | — | ✔ |

El menú de las iniciales contiene "Mi perfil" y "Cerrar sesión".

## 7. Árbol de la versión móvil

El tipo es jerárquico con barra inferior de cinco accesos.

```mermaid
flowchart TD
    B((Barra inferior)) --> M1[Inicio]
    B --> M2[Tickets]
    B --> M3[Nuevo]
    B --> M4[Equipos]
    B --> M5[Más]
    M1 --> P04[P04 Inicio]
    M2 --> P05[P05 Lista] --> P07[P07 Detalle]
    M3 --> P06[P06 Nuevo ticket]
    M4 --> P08[P08 Lista] --> P10[P10 Hoja de vida]
    P08 --> P09[P09 Formulario]
    M5 --> P11[P11 Artículos] --> P12[P12 Artículo]
    P11 --> P13[P13 Formulario]
    M5 --> P19[P19 Avisos]
    M5 --> P18[P18 Mi perfil]
    M5 --> P14[P14 Reportes]
    M5 --> P15[P15 Usuarios] --> P16[P16 Formulario]
    M5 --> P17[P17 Configuración]
    M5 --> CS[Cerrar sesión]
```

```
┌──────────────────────────┐
│ Setto           Avisos 3 │
├──────────────────────────┤
│                          │
│   Contenido en tarjetas  │
│                          │
├──────────────────────────┤
│ Inicio Tickets (+) Equipos Más │
└──────────────────────────┘
```

| Componente | Cantidad | Detalle |
|---|---:|---|
| Accesos de la barra | 5 | Ícono y texto, de 56 px de alto |
| Opciones en "Más" | 4 a 7 | Solicitante 4, técnico 5 y administrador 7 |
| Pantallas en móvil | 20 | Las mismas de la web |

"Más" se abre como panel inferior y no cuenta como pantalla. El botón Atrás de Android vuelve a la pantalla anterior y, en Inicio, sale de la aplicación.

### 7.1 Tamaños de referencia

| Referencia | Ancho y alto | Se prueba con |
|---|---|---|
| Celular pequeño | 360 × 640 | Emulador |
| Celular común | 393 × 873 | Dispositivo real |
| Tableta | 768 × 1024 | Emulador |
| Portátil | 1366 × 768 | Equipo del equipo de desarrollo |
| Monitor | 1920 × 1080 | Equipo del equipo de desarrollo |

## 8. Plantillas de página

| Plantilla | Estructura | Pantallas |
|---|---|---|
| **Acceso** | Tarjeta centrada, sin menú | P01, P02, P03 |
| **Lista** | Título, filtros, resultados y paginación | P05, P08, P11, P15, P19 |
| **Detalle** | Encabezado con acciones, contenido y panel lateral | P07, P10, P12 |
| **Formulario** | Título, campos y acciones al final | P06, P09, P13, P16, P18 |
| **Tablero** | Filtros e indicadores en tarjetas | P04, P14 |
| **Pestañas** | Pestañas y tabla editable | P17 |
| **Mensaje** | Ícono, texto y una acción | P20 |

## 9. Verificación del mapa

- Toda sección tiene una entrada en el menú o en la barra.
- Toda pantalla de detalle tiene enlace de regreso a su lista con los filtros conservados.
- La ruta visible en la parte superior muestra la ubicación en los niveles 2 y 3.
- El mapa se explica a una persona ajena al proyecto durante la [validación con prototipos](../02-requisitos/04-validacion-prototipos.md). Se aprueba si ubica cinco funciones sin ayuda.
