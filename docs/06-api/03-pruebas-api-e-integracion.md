# Pruebas de API e integración entre capas

> Setto · Versión 1.0 · 24 de diciembre de 2026

## 1. Integración entre capas

### 1.1 Recorrido de una petición

```mermaid
sequenceDiagram
    actor U as Usuario
    participant P as Página NuevoTicket
    participant S as Servicio de API (cliente)
    participant I as Intermediarios
    participant C as ControladorTickets
    participant N as ServicioTickets
    participant L as ServicioSla
    participant R as Repositorios
    participant B as MySQL

    U->>P: Enviar solicitud
    P->>P: Revisar campos obligatorios
    P->>S: crearTicket(datos)
    S->>I: POST /api/v1/tickets
    I->>I: Sesión, rol y validación
    I->>C: Petición válida
    C->>N: crear(datos, usuario)
    N->>L: calcularPrioridad(medio, alta)
    L-->>N: alta
    N->>R: Horas de la prioridad y festivos
    R->>B: SELECT
    B-->>R: Filas
    R-->>N: 2 h, 10 h y festivos
    N->>L: sumarMinutosHabiles(...)
    L-->>N: Fechas límite
    N->>B: Iniciar transacción
    N->>R: Insertar ticket, historial y avisos
    R->>B: INSERT
    N->>B: Confirmar
    N-->>C: Ticket creado
    C-->>S: 201 con datos
    S-->>P: Ticket
    P-->>U: Código y fecha máxima
```

### 1.2 Dos técnicos toman el mismo ticket

```mermaid
sequenceDiagram
    participant A as Camilo
    participant X as API
    participant B as MySQL
    participant D as Sandra
    A->>X: PATCH /tickets/123/asignacion
    D->>X: PATCH /tickets/123/asignacion
    X->>B: Actualizar si estado = abierto (Camilo)
    B-->>X: 1 fila cambiada
    X->>B: Actualizar si estado = abierto (Sandra)
    B-->>X: 0 filas cambiadas
    X-->>A: 200 asignado
    X-->>D: 409 CONFLICTO_ESTADO
```

### 1.3 Falla a mitad de un movimiento

```mermaid
sequenceDiagram
    participant S as ServicioActivos
    participant B as MySQL
    S->>B: Iniciar transacción
    S->>B: Actualizar activo
    B-->>S: Correcto
    S->>B: Insertar movimiento
    B-->>S: Error
    S->>B: Deshacer
    Note over B: El activo queda como estaba
```

### 1.4 Qué comprueba cada capa

| Dato | Interfaz | Intermediarios | Servicio | Base de datos |
|---|---|---|---|---|
| Campo obligatorio | Avisa | Rechaza | — | `NOT NULL` |
| Formato y longitud | Avisa | Rechaza | — | Tipo y tamaño |
| Permiso por rol | Oculta el botón | Rechaza | — | — |
| Dueño del registro | Usa `acciones` | — | Rechaza | — |
| Reglas de negocio | — | — | Rechaza | — |
| Valor único | Muestra el error | — | Traduce el error | `UNIQUE` |
| Relación válida | Lista cerrada | — | Comprueba que esté activo | Clave foránea |

---

## 2. Organización en Postman

El plan gratuito de Postman está pensado para uso individual. Por eso las colecciones **se exportan al repositorio** en `pruebas/postman/` y cada integrante las importa. Las colecciones exportadas son archivos JSON que se versionan como cualquier otro.

### 2.1 Colección

```
Setto API v1
├── 00 Salud
├── 01 Autenticación
├── 02 Usuarios
├── 03 Tickets
│   ├── Crear y consultar
│   ├── Atender
│   ├── Cerrar y reabrir
│   └── Comentarios y adjuntos
├── 04 Activos
├── 05 Artículos
├── 06 Catálogos, prioridades y festivos
├── 07 Notificaciones
├── 08 Reportes
└── 09 Recorridos completos
    ├── Ticket de principio a fin
    ├── Reapertura
    └── Vida de un activo
```

Son 50 peticiones base, una por punto de acceso, más las variantes de error y los recorridos.

### 2.2 Entornos

| Variable | `local` | `ensayo` |
|---|---|---|
| `url_base` | `http://localhost:3000/api/v1` | `https://ensayo.setto.local/api/v1` |
| `correo_solicitante` | `paola.renteria@altavela.com.co` | Igual |
| `correo_tecnico` | `camilo.ospina@altavela.com.co` | Igual |
| `correo_administrador` | `luisa.cardenas@altavela.com.co` | Igual |
| `contrasena_demo` | Se escribe en el equipo de cada uno, sin exportarla | Igual |
| `credencial_solicitante`, `credencial_tecnico`, `credencial_administrador` | Las guarda la petición de inicio de sesión | Igual |
| `id_ticket`, `id_activo` | Los guardan las peticiones de creación | Igual |

`ensayo.setto.local` se resuelve en el archivo de nombres del equipo hacia la máquina virtual de ensayo. **No hay entorno de producción en Postman**, para evitar crear datos por accidente. Las contraseñas y credenciales se guardan como valores locales y se revisa que el archivo exportado no las incluya.

### 2.3 Nombre de cada petición

`[rol] acción - resultado esperado`, por ejemplo:

- `[S] Crear ticket - 201`
- `[S] Crear ticket sin título - 400`
- `[T] Resolver ticket de otro - 403`

### 2.4 Comprobaciones mínimas

| Comprobación | En cuáles |
|---|---|
| Código HTTP esperado | Todas |
| Responde en menos de 800 ms | Consultas |
| Tiene la forma `datos` o `error` | Todas, menos 204 y archivos |
| No contiene `contrasena_hash` | Autenticación y usuarios |
| Contiene los campos del contrato | Consultas |
| Guarda identificadores para el siguiente paso | Creaciones |

### 2.5 Variantes obligatorias

Para cada punto de acceso privado se prueban cuatro situaciones: correcta, sin credencial (401), con un rol sin permiso (403 o 404) y con datos inválidos (400), cuando apliquen.

| Regla crítica | Petición | Resultado |
|---|---|---|
| RN-03 | Cinco ingresos fallidos y uno correcto | 423 |
| RN-11 | Resolver un ticket abierto | 422 |
| RN-12 | Tomar un ticket ya tomado | 409 |
| RN-19 | Detalle como solicitante con comentario interno | No aparece |
| RN-20 | Detalle de un ticket ajeno como solicitante | 404 |
| RN-21 | Dar de baja un activo asignado | 422 |
| RN-23 | Desactivar a quien tiene equipos | 422 |

## 3. Recorrido completo de un ticket

| Paso | Rol | Petición | Esperado |
|---:|---|---|---|
| 1 | Solicitante | `POST /tickets` | 201, `abierto` |
| 2 | Administrador | `GET /tecnicos/carga` | 200, uno sugerido |
| 3 | Administrador | `PATCH /tickets/{id_ticket}/asignacion` | 200, `asignado` |
| 4 | Técnico | `PATCH /tickets/{id_ticket}/estado` a `en_proceso` | 200 |
| 5 | Técnico | `POST /tickets/{id_ticket}/comentarios` | 201 |
| 6 | Técnico | `PATCH /tickets/{id_ticket}/estado` a `en_espera` | 200, `en_pausa` |
| 7 | Técnico | `PATCH /tickets/{id_ticket}/estado` a `en_proceso` | 200 |
| 8 | Técnico | `POST /tickets/{id_ticket}/solucion` | 200, `resuelto` |
| 9 | Solicitante | `POST /tickets/{id_ticket}/reapertura` | 200, `en_proceso` |
| 10 | Técnico | `POST /tickets/{id_ticket}/solucion` | 200, `resuelto` |
| 11 | Solicitante | `POST /tickets/{id_ticket}/cierre` | 200, `cerrado` |
| 12 | Solicitante | `POST /tickets/{id_ticket}/comentarios` | 422 |

## 4. Cuándo se ejecutan

| Momento | Qué | Quién |
|---|---|---|
| Al terminar un punto de acceso | Sus peticiones | Rol 1 |
| En el punto de integración | Toda la colección | Rol 3 |
| Antes de publicar | Colección completa en ensayo | Rol 3 |
| Después de publicar | Solo `GET /salud` y un ingreso manual en el navegador | Rol 3 |

## 5. Evidencia

Cada ejecución completa se registra en `pruebas/evidencias/` con fecha, entorno, versión, total de peticiones, fallas y captura del resumen. Las fallas se reportan como *issue* con la etiqueta `error`.
