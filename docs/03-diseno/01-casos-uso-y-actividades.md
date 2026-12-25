# Casos de uso y diagramas de actividades

> Setto · Notación UML 2.5

| Versión | Fecha | Responsable | Cambio |
|---|---|---|---|
| 0.1 | 11 de diciembre de 2026 | Integrante 1 | Primer diagrama |
| 1.0 | 24 de diciembre de 2026 | Integrante 1, revisado por Integrante 2 | Plantillas extendidas y actividades |

## 1. Actores

| Actor | Tipo | Descripción |
|---|---|---|
| Visitante | Principal | Persona sin sesión |
| Solicitante | Principal | Empleado con cuenta activa |
| Técnico | Principal | Atiende tickets y activos. Puede hacer todo lo del solicitante |
| Administrador | Principal | Coordinación de TI. Puede hacer todo lo del técnico |
| Reloj del sistema | Secundario | Ejecuta el cierre automático cada hora |

## 2. Diagrama general

Mermaid no tiene un tipo propio de caso de uso. Se representan los actores con círculos y los casos con óvalos.

```mermaid
flowchart LR
    V((Visitante))
    S((Solicitante))
    T((Técnico))
    A((Administrador))
    R((Reloj))

    subgraph Setto
        subgraph Acceso
            CU01([CU-01 Iniciar y cerrar sesión])
            CU02([CU-02 Registrarse])
            CU03([CU-03 Cambiar y restablecer contraseña])
            CU04([CU-04 Administrar usuarios])
        end
        subgraph Tickets
            CU05([CU-05 Crear ticket])
            CU06([CU-06 Consultar tickets])
            CU07([CU-07 Ver detalle])
            CU08([CU-08 Asignar o tomar])
            CU09([CU-09 Atender y clasificar])
            CU10([CU-10 Comentar])
            CU11([CU-11 Adjuntar])
            CU12([CU-12 Resolver])
            CU13([CU-13 Confirmar o reabrir])
            CU14([CU-14 Controlar tiempos])
        end
        subgraph Inventario
            CU15([CU-15 Registrar activos])
            CU16([CU-16 Mover activo])
            CU17([CU-17 Ver hoja de vida])
            CU18([CU-18 Consultar mis equipos])
        end
        subgraph Conocimiento
            CU19([CU-19 Publicar artículos])
            CU20([CU-20 Buscar artículos])
        end
        subgraph Gestión
            CU21([CU-21 Configurar catálogos])
            CU22([CU-22 Recibir avisos])
            CU23([CU-23 Consultar tablero])
            CU24([CU-24 Exportar])
        end
    end

    V --> CU01 & CU02
    S --> CU03 & CU05 & CU06 & CU07 & CU10 & CU13 & CU18 & CU20 & CU22
    T --> CU08 & CU09 & CU12 & CU14 & CU15 & CU16 & CU17 & CU19 & CU23
    A --> CU04 & CU21 & CU24
    R --> CU13
    T -. "es un" .-> S
    A -. "es un" .-> T
    CU05 -. "«extiende»" .-> CU11
    CU05 -. "«incluye»" .-> CU14
    CU05 -. "«extiende»" .-> CU20
```

**CU-25 Usar Setto desde el celular** no aparece porque no es una función distinta: es la misma aplicación en otro dispositivo.

## 3. Convenciones de las plantillas

- **Código:** `CU-nn`, igual al número del requisito `RF-nn`.
- **Versión:** cambia cuando cambia el comportamiento, no la redacción.
- **Flujos alternos:** se numeran con el paso donde ocurren, por ejemplo `4a`.

Se desarrollan los nueve casos con más reglas. Los demás quedan cubiertos por la descripción de [Requisitos](../02-requisitos/01-especificacion-requisitos.md#3-requisitos-funcionales).

---

## 4. Plantillas extendidas

### CU-01 Iniciar y cerrar sesión

| Campo | Contenido |
|---|---|
| Versión y responsable | 1.0 · Integrante 1 |
| Actores | Visitante, después Solicitante, Técnico o Administrador |
| Propósito | Entrar de forma segura y ver solo lo permitido |
| Precondiciones | La cuenta existe |
| Disparador | La persona abre Setto sin sesión |
| Flujo principal | 1. El sistema muestra correo y contraseña. 2. El actor los escribe y envía. 3. El sistema comprueba que la cuenta no esté bloqueada. 4. Compara la contraseña. 5. Comprueba que la cuenta esté activa. 6. Reinicia los intentos y guarda el último acceso. 7. Emite una credencial de 8 horas. 8. Abre el inicio del rol |
| Alternos | **3a.** Bloqueada: informa que espere 15 minutos. **4a.** No coincide: suma un intento y muestra el mensaje único. **4b.** Quinto intento: bloquea. **5a.** Pendiente o inactiva: explica a quién contactar. **7a.** Contraseña temporal o política sin aceptar: abre P03 |
| Postcondiciones | Sesión abierta. Al cerrarla, la credencial deja de servir |
| Relacionados | RN-03, RN-04 · P01, P03 · tabla `usuarios` |

### CU-02 Registrarse

| Campo | Contenido |
|---|---|
| Versión y responsable | 1.0 · Integrante 1 |
| Actores | Visitante |
| Propósito | Solicitar una cuenta con datos verificables |
| Precondiciones | Tiene correo corporativo |
| Disparador | Elige "Crear cuenta" |
| Flujo principal | 1. El sistema carga sedes y áreas activas. 2. El actor completa el formulario. 3. Acepta la política de datos. 4. Envía. 5. El sistema valida cada campo. 6. Comprueba que correo y documento no existan. 7. Guarda la cuenta como pendiente. 8. Avisa a los administradores. 9. Explica el paso siguiente |
| Alternos | **5a.** Dato inválido: señala el campo y conserva lo demás. **6a.** Correo o documento existente: lo informa junto al campo |
| Postcondiciones | Cuenta pendiente. No puede entrar hasta ser aprobada |
| Relacionados | RN-01, RN-02, RN-26 · P02 · tabla `usuarios` |

### CU-05 Crear ticket

| Campo | Contenido |
|---|---|
| Versión y responsable | 1.0 · Integrante 1 |
| Actores | Solicitante, Técnico, Administrador |
| Propósito | Registrar un problema o petición con la información justa |
| Precondiciones | Sesión activa |
| Disparador | Elige "Nuevo ticket" o "Reportar problema" en un equipo |
| Flujo principal | 1. El sistema muestra el formulario. 2. El actor escribe el título. 3. El sistema sugiere artículos. 4. El actor elige tipo, categoría y equipo, describe y responde las dos preguntas. 5. Envía. 6. El sistema valida. 7. Calcula prioridad y fechas límite. 8. Guarda ticket, historial y avisos en una sola transacción. 9. Sube los adjuntos. 10. Muestra código y tiempo máximo de solución |
| Alternos | **3a.** Un artículo resuelve: el actor sale sin crear. **4a.** Técnico o administrador: elige a otro solicitante. **6a.** Datos inválidos: señala campos. **9a.** Falla un adjunto: el ticket ya existe y se ofrece reintentar |
| Postcondiciones | Ticket abierto con fechas límite |
| Relacionados | RN-07, RN-08, RN-09, RN-18 · P06 · tablas `tickets`, `historial_tickets`, `notificaciones` |

### CU-08 Asignar o tomar ticket

| Campo | Contenido |
|---|---|
| Versión y responsable | 1.0 · Integrante 1 |
| Actores | Administrador, Técnico |
| Propósito | Dar un responsable al ticket |
| Precondiciones | Ticket abierto, asignado, en proceso o en espera |
| Disparador | El administrador elige "Asignar" o el técnico elige "Tomar ticket" |
| Flujo principal | 1. El sistema muestra técnicos por carga. 2. El administrador elige. 3. El sistema comprueba que el técnico esté activo. 4. Guarda la asignación y el historial. 5. Avisa al técnico y al solicitante |
| Alternos | **1a.** El técnico toma: se omite la lista y se asigna a sí mismo, solo si está abierto. **4a.** Otro lo tomó antes: informa y recarga |
| Postcondiciones | El ticket tiene técnico. Si estaba abierto, queda asignado |
| Relacionados | RN-11, RN-12 · P05, P07 · tablas `tickets`, `historial_tickets` |

### CU-09 Atender y clasificar

| Campo | Contenido |
|---|---|
| Versión y responsable | 1.0 · Integrante 1 |
| Actores | Técnico asignado, Administrador |
| Propósito | Mantener el ticket fiel a la realidad |
| Precondiciones | Ticket asignado al técnico, o sesión de administrador |
| Disparador | Abre el ticket y elige una acción |
| Flujo principal | 1. Elige "Iniciar atención". 2. El sistema comprueba la transición. 3. Guarda la primera respuesta si no existe. 4. El actor trabaja y comenta |
| Alternos | **2a.** Transición inválida: rechaza e informa el estado real. **4a.** Falta algo externo: pone en espera con motivo. Al retomar, el sistema corre la fecha límite. **4b.** Clasificación equivocada: corrige y el sistema recalcula. **4c.** El ticket no procede y aún no se ha iniciado: el administrador lo cancela con motivo |
| Postcondiciones | Estado, fechas e historial coherentes |
| Relacionados | RN-08, RN-10, RN-11, RN-13, RN-28 · P07 · tabla `tickets` |

### CU-12 Resolver ticket

| Campo | Contenido |
|---|---|
| Versión y responsable | 1.0 · Integrante 1 |
| Actores | Técnico asignado, Administrador |
| Propósito | Dejar constancia de la solución |
| Precondiciones | Ticket en proceso |
| Disparador | Elige "Resolver" |
| Flujo principal | 1. El sistema pide la solución. 2. El actor la describe. 3. El sistema valida la longitud. 4. Guarda solución y fecha de resolución. 5. Avisa al solicitante |
| Alternos | **3a.** Menos de 20 caracteres: pide más detalle |
| Postcondiciones | Ticket resuelto. Empieza a contar el plazo de 3 días hábiles |
| Relacionados | RN-14 · P07 · tabla `tickets` |

### CU-13 Confirmar, calificar o reabrir

| Campo | Contenido |
|---|---|
| Versión y responsable | 1.0 · Integrante 1 |
| Actores | Solicitante del ticket, Reloj del sistema |
| Propósito | Que el cierre lo decida quien tuvo el problema |
| Precondiciones | Ticket resuelto |
| Disparador | Abre el aviso o el ticket |
| Flujo principal | 1. El sistema muestra la solución y pregunta si funcionó. 2. El actor confirma. 3. Califica de 1 a 5. 4. El sistema cierra y avisa al técnico |
| Alternos | **2a.** Sigue fallando: escribe el motivo, el ticket vuelve a en proceso y se reinicia la fecha de solución. **3a.** Califica con 1 o 2: el comentario es obligatorio. **1a.** Pasan 3 días hábiles: el reloj lo cierra sin calificación |
| Postcondiciones | Ticket cerrado o reabierto |
| Relacionados | RN-15, RN-16, RN-17 · P07 · tabla `tickets` |

### CU-16 Mover activo

| Campo | Contenido |
|---|---|
| Versión y responsable | 1.0 · Integrante 1 |
| Actores | Técnico, Administrador |
| Propósito | Saber siempre dónde está cada equipo y quién responde por él |
| Precondiciones | El activo no está dado de baja |
| Disparador | Elige "Registrar movimiento" en la hoja de vida |
| Flujo principal | 1. El sistema muestra los movimientos válidos para el estado. 2. El actor elige uno y completa los datos. 3. El sistema comprueba permisos y estado. 4. Actualiza el activo y guarda el movimiento en una sola transacción |
| Alternos | **3a.** El estado cambió mientras tanto: informa y recarga. **4a.** Error: no queda ningún cambio |
| Postcondiciones | Activo y movimiento coherentes |
| Relacionados | RN-21 · P10 · tablas `activos`, `movimientos_activo` |

### CU-04 Administrar usuarios

| Campo | Contenido |
|---|---|
| Versión y responsable | 1.0 · Integrante 1 |
| Actores | Administrador |
| Propósito | Controlar quién entra y con qué permisos |
| Precondiciones | Sesión de administrador |
| Disparador | Abre "Usuarios" o un aviso de cuenta pendiente |
| Flujo principal | 1. El sistema lista los usuarios. 2. El actor filtra y elige. 3. Aprueba, crea, edita, desactiva o restablece la contraseña. 4. El sistema comprueba las reglas y guarda |
| Alternos | **4a.** Es su propia cuenta: impide desactivarla o cambiarle el rol. **4b.** Es el último administrador: lo impide. **4c.** Tiene activos o tickets pendientes: indica cuántos |
| Postcondiciones | Cuenta actualizada. Si se desactivó, sin sesiones abiertas |
| Relacionados | RN-05, RN-06, RN-23 · P15, P16 · tabla `usuarios` |

---

## 5. Diagramas de actividades

### 5.1 Atención completa de un ticket

```mermaid
flowchart TB
    subgraph SO["Solicitante"]
        a1([Inicio]) --> a2[Describir problema]
        a9{¿Funcionó?}
        a10[Calificar]
        a11[Escribir motivo]
    end
    subgraph SI["Sistema"]
        b1[Validar datos]
        b2[Calcular prioridad y fechas]
        b3[Guardar y avisar]
        b4[Correr fecha límite]
        b5[Marcar resuelto]
        b6[Cerrar ticket]
        b7([Fin])
    end
    subgraph AD["Administrador"]
        c1[Asignar técnico]
    end
    subgraph TE["Técnico"]
        d1[Iniciar atención]
        d2{¿Falta algo externo?}
        d3[Poner en espera]
        d4[Retomar]
        d5[Describir solución]
    end
    a2 --> b1 --> b2 --> b3 --> c1 --> d1 --> d2
    d2 -- Sí --> d3 --> d4 --> b4 --> d2
    d2 -- No --> d5 --> b5 --> a9
    a9 -- Sí --> a10 --> b6 --> b7
    a9 -- No --> a11 --> d1
    b5 -. "3 días hábiles sin respuesta" .-> b6
```

### 5.2 Registro y aprobación de una cuenta

```mermaid
flowchart TB
    subgraph VI["Visitante"]
        a1([Inicio]) --> a2[Completar formulario]
        a3[Corregir campos]
        a4[Iniciar sesión]
        a5([Fin])
    end
    subgraph SI["Sistema"]
        b1{¿Datos válidos y únicos?}
        b2[Guardar como pendiente]
        b3[Avisar a administradores]
    end
    subgraph AD["Administrador"]
        c1{¿Es empleado?}
        c2[Activar cuenta]
        c3[Marcar inactiva]
    end
    a2 --> b1
    b1 -- No --> a3 --> b1
    b1 -- Sí --> b2 --> b3 --> c1
    c1 -- Sí --> c2 --> a4 --> a5
    c1 -- No --> c3 --> a5
```

### 5.3 Entrega de un equipo

```mermaid
flowchart TB
    subgraph TE["Técnico"]
        a1([Inicio]) --> a2[Escanear QR del equipo]
        a3[Elegir asignar y buscar usuario]
        a4[Entregar el equipo]
        a5([Fin])
    end
    subgraph SI["Sistema"]
        b1{¿Está disponible?}
        b2[Mostrar motivo]
        b3{¿Usuario activo?}
        b4[Actualizar activo y guardar movimiento]
    end
    a2 --> b1
    b1 -- No --> b2 --> a5
    b1 -- Sí --> a3 --> b3
    b3 -- No --> a3
    b3 -- Sí --> b4 --> a4 --> a5
```

### 5.4 Cierre automático

```mermaid
flowchart TD
    A([Cada hora]) --> B[Buscar tickets resueltos]
    B --> C{¿Quedan por revisar?}
    C -- No --> Z([Fin])
    C -- Sí --> D[Contar horas hábiles desde la resolución]
    D --> E{¿30 o más?}
    E -- No --> C
    E -- Sí --> F[Cerrar, guardar historial y avisar] --> C
```

Tres días hábiles equivalen a 30 horas hábiles.
