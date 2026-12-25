# Convenciones de la API

> Setto · API REST · Versión 1.0 · 24 de diciembre de 2026

## 1. Bases

| Tema | Convención |
|---|---|
| Dirección base | Desarrollo: `http://localhost:3000/api/v1`. Producción: `https://setto.com.co/api/v1` |
| Formato | JSON en UTF-8. Archivos en `multipart/form-data` |
| Versión | En la ruta (`/v1`). Solo cambia si se rompe la compatibilidad |
| Nombres de ruta | Sustantivos en plural, minúsculas y guion medio: `/tipos-activo` |
| Nombres de campo | `snake_case`, iguales a las columnas |
| Fechas con hora | ISO 8601 con desfase: `2027-02-01T09:15:00-05:00` |
| Fechas sin hora | `AAAA-MM-DD` |
| Verdadero o falso | `true` y `false` en JSON, aunque la base de datos guarde 1 y 0 |
| Dinero | Número con máximo dos decimales, en COP |

### 1.1 Métodos

| Método | Uso | Se puede repetir sin efecto adicional |
|---|---|:---:|
| `GET` | Consultar | Sí |
| `POST` | Crear, o ejecutar una acción del negocio | No |
| `PATCH` | Cambiar algunos campos | Sí |
| `DELETE` | Quitar. Solo existe en festivos | Sí |

## 2. Cabeceras

| Cabecera | Cuándo | Valor |
|---|---|---|
| `Authorization` | Rutas privadas | `Bearer` y la credencial |
| `Content-Type` | Al enviar datos | `application/json` |
| `X-Id-Peticion` | En toda respuesta | Código para rastrear errores |

## 3. Autenticación y autorización

```mermaid
sequenceDiagram
    participant C as Cliente
    participant A as API
    participant B as MySQL
    C->>A: POST /autenticacion/inicio-sesion
    A->>B: Buscar usuario por correo
    B-->>A: Usuario con contrasena_hash
    A->>A: Comparar con bcrypt
    A-->>C: credencial y usuario
    C->>A: GET /tickets con Authorization
    A->>A: Verificar firma y vencimiento
    A->>B: Consultar estado y version_sesion
    B-->>A: activo, versión 3
    A->>A: Comprobar versión y rol
    A-->>C: 200 con datos
```

- La credencial es un JWT con `id_usuario`, `rol` y `version_sesion`. Vence a las 8 horas.
- El rol se lee de la base de datos en cada petición. Si cambia, tiene efecto inmediato.
- Con contraseña temporal o política sin aceptar, solo funcionan `GET /autenticacion/perfil`, `POST /autenticacion/cambiar-contrasena` y `POST /autenticacion/cierre-sesion`. Lo demás responde `403 CAMBIO_CONTRASENA_REQUERIDO`.
- Un registro ajeno responde `404`, no `403`, para no revelar que existe.

## 4. Respuestas correctas

**Un elemento**

```json
{
  "datos": { "id_ticket": 123, "codigo": "TK-000123", "estado": "abierto" }
}
```

**Una lista**

```json
{
  "datos": [ { "id_ticket": 123, "codigo": "TK-000123" } ],
  "paginacion": { "pagina": 1, "limite": 20, "total": 86, "paginas": 5 }
}
```

| Código | Cuándo |
|---:|---|
| 200 | Consulta o cambio correcto |
| 201 | Se creó un registro |
| 204 | Correcto y sin contenido |

## 5. Paginación, filtros y orden

| Parámetro | Significado | Predeterminado | Límite |
|---|---|---|---|
| `pagina` | Número de página | 1 | Desde 1 |
| `limite` | Filas por página | 20 | De 1 a 100 |
| `orden` | Campo, con `-` para descendente | Depende de la lista | Solo campos permitidos |
| `busqueda` | Texto libre | — | 2 a 100 caracteres |

- Un filtro acepta varios valores separados por coma: `estado=abierto,asignado`.
- Los filtros se combinan con "y".
- Un parámetro desconocido se ignora. Un valor inválido responde `400`.

Ejemplo: `GET /api/v1/tickets?estado=abierto,asignado&vencidos=true&orden=fecha_limite_solucion&pagina=2`

## 6. Errores

```json
{
  "error": {
    "codigo": "DATOS_INVALIDOS",
    "mensaje": "Revisa los campos marcados",
    "detalles": [
      { "campo": "correo", "mensaje": "Usa tu correo @altavela.com.co" }
    ],
    "id_peticion": "a1b2c3"
  }
}
```

`detalles` solo aparece cuando hay campos por corregir. `mensaje` se puede mostrar tal cual a la persona. Nunca se envían trazas ni consultas SQL.

| HTTP | Código | Significado |
|---:|---|---|
| 400 | `DATOS_INVALIDOS` | Uno o más campos no cumplen el formato |
| 400 | `ARCHIVO_NO_PERMITIDO` | Tipo, tamaño o contenido inválido |
| 401 | `CREDENCIALES_INVALIDAS` | Correo o contraseña incorrectos |
| 401 | `SESION_INVALIDA` | Falta la credencial, venció o fue invalidada |
| 403 | `CUENTA_PENDIENTE` | Falta la aprobación |
| 403 | `CUENTA_INACTIVA` | Cuenta desactivada |
| 403 | `SIN_PERMISO` | El rol no puede hacer esto |
| 403 | `CAMBIO_CONTRASENA_REQUERIDO` | Debe cambiar la contraseña o aceptar la política |
| 404 | `NO_ENCONTRADO` | No existe o no es visible |
| 409 | `DATO_DUPLICADO` | Correo, cédula, código, serial o nombre repetido |
| 409 | `CONFLICTO_ESTADO` | El registro cambió mientras tanto |
| 422 | `TRANSICION_INVALIDA` | El ticket o el activo no admite ese cambio |
| 422 | `REGLA_INCUMPLIDA` | Otra regla del negocio lo impide. El mensaje explica cuál |
| 423 | `CUENTA_BLOQUEADA` | Demasiados intentos |
| 429 | `DEMASIADAS_PETICIONES` | Se superó el límite por minuto |
| 500 | `ERROR_INTERNO` | Falla inesperada |
| 503 | `SERVICIO_NO_DISPONIBLE` | La base de datos no responde |

`CUENTA_BLOQUEADA`, `CUENTA_PENDIENTE` y `CUENTA_INACTIVA` usan las clases `ErrorAutenticacion` o `ErrorPermiso` con un estado HTTP propio. `DEMASIADAS_PETICIONES`, `ERROR_INTERNO` y `SERVICIO_NO_DISPONIBLE` los genera el intermediario de errores, no un servicio.

## 7. Límites

| Límite | Valor |
|---|---|
| Peticiones generales | 100 por minuto por usuario, o por IP si no hay sesión |
| Ingreso y registro | 30 por minuto por IP. Una sede completa comparte la misma IP |
| Tamaño del cuerpo JSON | 100 KB |
| Tamaño por archivo | 5 MB |

## 8. Orígenes permitidos

| Entorno | Origen |
|---|---|
| Desarrollo | `http://localhost:5173` |
| Producción web | `https://setto.com.co` |
| Aplicación Android | `https://localhost`, que es el origen interno de Capacitor |

## 9. Reglas para cambiar un contrato

1. Se propone en una solicitud de integración que solo cambia el documento.
2. Lo aprueban los roles 1 y 2. Si cambia una consulta, también el 3.
3. Agregar un campo opcional es compatible. Renombrar, quitar o volver obligatorio no lo es.
4. Primero cambia el documento, después el servidor y al final la interfaz.
