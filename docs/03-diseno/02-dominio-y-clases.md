# Modelo de dominio y clases de diseño

> Setto · Versión 1.0 · 24 de diciembre de 2026

## 1. Dos modelos con propósitos distintos

| Modelo | Responde a | Lo lee |
|---|---|---|
| **De dominio** | ¿Qué cosas existen en el negocio y cómo se relacionan? | Cliente y equipo |
| **De diseño** | ¿Qué clases se programan en el servidor? | Equipo |

## 2. Modelo de dominio

```mermaid
classDiagram
    class Persona {
        <<abstracta>>
        nombres
        apellidos
        correo
        nombreCompleto()
    }
    class Solicitante {
        crearTicket()
        confirmarSolucion()
        reabrirTicket()
    }
    class Tecnico {
        tomarTicket()
        atenderTicket()
        moverActivo()
    }
    class Administrador {
        asignarTicket()
        administrarUsuarios()
        configurarTiempos()
    }
    class Registro {
        <<abstracta>>
        autor
        creado_en
    }
    class Ticket {
        codigo
        titulo
        descripcion
        impacto
        urgencia
        estado
        cambiarEstado()
        estaVencido()
    }
    class Comentario {
        contenido
        es_interno
    }
    class Adjunto {
        nombre_original
        tamano_bytes
    }
    class CambioTicket {
        accion
        valor_anterior
        valor_nuevo
    }
    class Prioridad {
        nombre
        horas_respuesta
        horas_solucion
    }
    class Categoria {
        nombre
    }
    class Activo {
        codigo_inventario
        marca
        modelo
        serial
        estado
        mover()
    }
    class TipoActivo {
        nombre
        prefijo
    }
    class MovimientoActivo {
        tipo
        observacion
    }
    class Articulo {
        titulo
        contenido
        estado
        publicar()
    }
    class Sede {
        nombre
        ciudad
    }
    class Area {
        nombre
    }
    class Notificacion {
        mensaje
        leida
    }

    Persona <|-- Solicitante
    Solicitante <|-- Tecnico
    Tecnico <|-- Administrador
    Registro <|-- Comentario
    Registro <|-- Adjunto
    Registro <|-- CambioTicket
    Registro <|-- MovimientoActivo

    Solicitante "1" --> "0..*" Ticket : crea
    Tecnico "0..1" --> "0..*" Ticket : atiende
    Ticket "1" *-- "0..*" Comentario
    Ticket "1" *-- "0..5" Adjunto
    Ticket "1" *-- "1..*" CambioTicket
    Ticket "0..*" --> "1" Prioridad
    Ticket "0..*" --> "1" Categoria
    Ticket "0..*" --> "0..1" Activo : afecta
    Activo "0..*" --> "1" TipoActivo
    Activo "0..*" --> "1" Sede : ubicado en
    Activo "0..*" --> "0..1" Solicitante : a cargo de
    Activo "1" *-- "1..*" MovimientoActivo
    Articulo "0..*" --> "1" Categoria
    Articulo "0..*" --> "1" Tecnico : escrito por
    Persona "0..*" --> "1" Sede
    Persona "0..*" --> "1" Area
    Persona "1" --> "0..*" Notificacion : recibe
```

### 2.1 Decisiones del dominio

- **`Persona` es abstracta:** nadie es "persona" a secas en el sistema. Siempre tiene un rol.
- **`Registro` es abstracta:** agrupa lo que comparten los hechos que no se modifican, que son autor y fecha.
- **La herencia de roles es conceptual.** En la base de datos hay una sola tabla `usuarios` con `id_rol`, porque los tres roles tienen los mismos datos y solo cambian los permisos.
- **Composición** (rombo lleno): un comentario no existe sin su ticket. **Asociación** (flecha): un activo existe aunque no tenga tickets.

### 2.2 Paquetes

```mermaid
flowchart TB
    subgraph PA["Paquete Acceso"]
        Persona ~~~ Solicitante ~~~ Tecnico ~~~ Administrador
    end
    subgraph PT["Paquete Tickets"]
        Ticket ~~~ Comentario ~~~ Adjunto ~~~ CambioTicket
    end
    subgraph PI["Paquete Inventario"]
        Activo ~~~ TipoActivo ~~~ MovimientoActivo
    end
    subgraph PC["Paquete Conocimiento"]
        Articulo
    end
    subgraph PG["Paquete Configuración"]
        Sede ~~~ Area ~~~ Categoria ~~~ Prioridad ~~~ Festivo
    end
    subgraph PN["Paquete Avisos"]
        Notificacion
    end
    PT --> PA
    PT --> PI
    PT --> PG
    PT --> PN
    PI --> PA
    PI --> PG
    PC --> PA
    PC --> PG
    PA --> PG
    PA --> PN
    PN --> PA
```

Acceso y Avisos se usan mutuamente: un registro de cuenta genera avisos y todo aviso pertenece a un usuario. Es la única dependencia en doble sentido y se resuelve en los servicios, no en los repositorios.

---

## 3. Clases de diseño del servidor

```mermaid
classDiagram
    direction LR
    class RepositorioBase {
        <<abstracta>>
        #baseDatos
        #tabla
        #clavePrimaria
        +buscarPorId(id, conexion)
        +insertar(datos, conexion)
        +actualizar(id, datos, conexion)
    }
    class RepositorioTickets {
        +listar(filtros)
        +buscarDetalle(id)
        +tomarSiAbierto(id, idTecnico, conexion)
        +listarResueltos()
        +contarPendientesPorTecnico(idTecnico)
    }
    class RepositorioActivos {
        +listar(filtros)
        +buscarDetalle(id)
        +contarPorResponsable(idUsuario)
    }
    class RepositorioUsuarios {
        +buscarPorCorreo(correo)
        +listar(filtros)
        +listarCargaTecnicos()
    }
    class ServicioTickets {
        -repositorioTickets
        -repositorioHistorial
        -servicioSla
        -servicioNotificaciones
        +crear(datos, usuario)
        +asignar(id, idTecnico, usuario)
        +cambiarEstado(id, datos, usuario)
        +clasificar(id, datos, usuario)
        +resolver(id, solucion, usuario)
        +cerrar(id, datos, usuario)
        +reabrir(id, motivo, usuario)
        +comentar(id, datos, usuario)
        +cerrarResueltosVencidos()
    }
    class ServicioSla {
        +calcularPrioridad(impacto, urgencia)
        +sumarMinutosHabiles(inicio, minutos, festivos)
        +contarMinutosHabiles(desde, hasta, festivos)
        +calcularEstadoSla(ticket, ahora, festivos)
    }
    class ServicioActivos {
        +registrar(datos, usuario)
        +editar(id, datos)
        +mover(id, datos, usuario)
    }
    class ServicioNotificaciones {
        +avisar(idsUsuarios, mensaje, idTicket, conexion)
        +avisarAdministradores(mensaje, idTicket, conexion)
    }
    class ControladorTickets {
        -servicioTickets
        +listar(peticion, respuesta)
        +crear(peticion, respuesta)
    }
    class ErrorAplicacion {
        <<abstracta>>
        +codigo
        +estadoHttp
        +mensaje
        +detalles
    }
    class ErrorValidacion
    class ErrorAutenticacion
    class ErrorPermiso
    class ErrorNoEncontrado
    class ErrorConflicto
    class ErrorRegla

    RepositorioBase <|-- RepositorioTickets
    RepositorioBase <|-- RepositorioActivos
    RepositorioBase <|-- RepositorioUsuarios
    ErrorAplicacion <|-- ErrorValidacion
    ErrorAplicacion <|-- ErrorAutenticacion
    ErrorAplicacion <|-- ErrorPermiso
    ErrorAplicacion <|-- ErrorNoEncontrado
    ErrorAplicacion <|-- ErrorConflicto
    ErrorAplicacion <|-- ErrorRegla
    ControladorTickets --> ServicioTickets
    ServicioTickets --> RepositorioTickets
    ServicioTickets --> ServicioSla
    ServicioTickets --> ServicioNotificaciones
    ServicioTickets ..> ErrorAplicacion : lanza
    ServicioActivos --> RepositorioActivos
```

El diagrama muestra las clases representativas. Las demás siguen el mismo patrón.

### 3.1 Servicios

| Servicio | Responsabilidad |
|---|---|
| `ServicioAutenticacion` | Registro, sesión, bloqueo, contraseñas y perfil |
| `ServicioUsuarios` | Administración de cuentas y carga de técnicos |
| `ServicioTickets` | Ciclo de vida, comentarios y adjuntos |
| `ServicioSla` | Prioridad, horas hábiles y semáforo. Funciones puras, sin base de datos |
| `ServicioActivos` | Inventario y movimientos |
| `ServicioArticulos` | Base de conocimiento |
| `ServicioCatalogos` | Catálogos, prioridades y festivos |
| `ServicioNotificaciones` | Crear y consultar avisos |
| `ServicioReportes` | Indicadores y archivos CSV |

---

## 4. Contrato de repositorios

Es el acuerdo entre los roles 1 y 3. El Rol 1 escribe servicios contra estas firmas y el Rol 3 las implementa. Todas las funciones son asíncronas.

**Reglas comunes**

- Devuelven objetos con los nombres de las columnas, o `null` si no existe.
- Los listados devuelven `{ filas, total }`.
- `insertar` devuelve el identificador creado, `actualizar` la cantidad de filas cambiadas.
- El parámetro `conexion` es opcional y siempre va al final. Se usa dentro de una transacción.
- `filtros` incluye `pagina`, `limite`, `orden` y los campos propios de cada lista.

| Repositorio | Métodos, además de los heredados |
|---|---|
| `RepositorioUsuarios` | `buscarConRol(id)` · `buscarIdRol(nombre)` · `buscarPorCorreo(correo)` · `buscarPorDocumento(numero_documento)` · `listar(filtros)` · `listarIdsAdministradores()` · `listarCargaTecnicos()` · `registrarIntentoFallido(id, intentos, bloqueadoHasta)` · `registrarAcceso(id)` · `incrementarVersionSesion(id, conexion)` |
| `RepositorioTickets` | `listar(filtros)` · `buscarDetalle(id)` · `tomarSiAbierto(id, idTecnico, conexion)` · `listarResueltos()` · `contarPendientesPorTecnico(idTecnico)` |
| `RepositorioComentarios` | `listarPorTicket(idTicket, incluirInternos)` |
| `RepositorioAdjuntos` | `listarPorTicket(idTicket)` · `contarPorTicket(idTicket)` |
| `RepositorioHistorial` | `listarPorTicket(idTicket)` |
| `RepositorioActivos` | `listar(filtros)` · `buscarDetalle(id)` · `contarPorResponsable(idUsuario)` |
| `RepositorioMovimientos` | `listarPorActivo(idActivo)` |
| `RepositorioArticulos` | `listar(filtros)` · `buscarDetalle(id)` · `incrementarVisitas(id)` |
| `RepositorioCatalogos` | `listar(catalogo, soloActivos)` · `buscarEn(catalogo, id)` · `insertarEn(catalogo, datos)` · `actualizarEn(catalogo, id, datos)` |
| `RepositorioPrioridades` | `listar()` · `buscarPorNombre(nombre)` |
| `RepositorioFestivos` | `listarEntre(desde, hasta)` · `insertarFestivo(datos)` · `eliminar(fecha)` |
| `RepositorioNotificaciones` | `listarPorUsuario(idUsuario, filtros)` · `contarSinLeer(idUsuario)` · `insertarVarias(avisos, conexion)` · `marcarLeida(id, idUsuario)` · `marcarTodas(idUsuario)` |
| `RepositorioReportes` | `obtenerResumen(filtros)` · `listarTicketsParaExportar(filtros)` · `listarActivosParaExportar(filtros)` |

Son 13 repositorios. Todos heredan de `RepositorioBase`, menos `RepositorioCatalogos` (trabaja con cuatro tablas), `RepositorioFestivos` (su clave es una fecha) y `RepositorioReportes` (solo consulta).

**Transacciones.** El módulo `configuracion/base-datos.js` ofrece `ejecutarTransaccion(funcion)`. Entrega una conexión, confirma si todo sale bien y deshace si algo falla.

---

## 5. Patrones de diseño

| Patrón | Dónde | Problema que evita |
|---|---|---|
| **Capas** | Todo el servidor | Mezclar reglas, SQL y HTTP en un archivo |
| **Repositorio** | `repositorios/` | SQL repartido por todas partes |
| **Capa de servicio** | `servicios/` | Reglas repetidas en varios controladores |
| **Inyección de dependencias** por constructor | Servicios y controladores | No poder probar sin base de datos |
| **Plantilla** | `RepositorioBase` | Repetir las consultas simples en cada tabla |
| **Cadena de responsabilidad** | Intermediarios de Express | Repetir la verificación de sesión, rol y datos |
| **Estado por tabla de transiciones** | `servicios/transiciones-ticket.js` | Condicionales anidados para cada cambio |
| **Instancia única** | Grupo de conexiones de MySQL | Abrir demasiadas conexiones |
| **Proveedor (Context)** | Sesión en React | Pasar el usuario por todos los componentes |
| **Gancho personalizado** | `ganchos/` en el cliente | Repetir la lógica de cargar datos y mostrar errores |

**Se descartaron a propósito:** fábricas abstractas, bus de eventos, CQRS y microservicios. Resuelven problemas que este proyecto no tiene.

### 5.1 Principios

- Una clase, una responsabilidad. Si su descripción necesita "y además", se divide.
- `ServicioSla` recibe la fecha actual y los festivos como parámetros. Así una prueba siempre da el mismo resultado.
- Se hereda solo cuando "es un" resulta cierto. Lo demás se resuelve recibiendo objetos en el constructor.
- Los campos internos usan `#`, la privacidad propia de JavaScript.

## 6. Errores de negocio

| Clase | Estado HTTP | Cuándo |
|---|---:|---|
| `ErrorValidacion` | 400 | Los datos no cumplen el formato |
| `ErrorAutenticacion` | 401 | No hay sesión válida o las credenciales fallan |
| `ErrorPermiso` | 403 | El rol o la condición no lo permite |
| `ErrorNoEncontrado` | 404 | No existe o no es visible para la persona |
| `ErrorConflicto` | 409 | Dato repetido o cambio simultáneo |
| `ErrorRegla` | 422 | Los datos son válidos, pero una regla lo impide |

Los códigos exactos de cada error están en [Convenciones de API](../06-api/01-convenciones-api.md#6-errores).
