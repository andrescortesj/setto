# Reglas de negocio y flujos

> Setto · Versión 1.0 · 24 de diciembre de 2026

Las reglas se programan en los servicios del servidor. La interfaz las usa solo para guiar al usuario.

## 1. Reglas de negocio

### 1.1 Acceso y usuarios

| Código | Regla |
|---|---|
| **RN-01** | Solo se registran correos `@altavela.com.co`. La cuenta nace con rol `solicitante` y estado `pendiente` hasta que un administrador la aprueba |
| **RN-02** | La contraseña tiene entre 10 y 72 caracteres, con al menos una letra y un número |
| **RN-03** | Cinco intentos fallidos seguidos bloquean el ingreso durante 15 minutos. Un ingreso correcto reinicia el contador |
| **RN-04** | La sesión dura 8 horas. Cerrar sesión, cambiar la contraseña, restablecerla o desactivar la cuenta invalida todas las sesiones de ese usuario |
| **RN-05** | Siempre existe al menos un administrador activo. Nadie puede desactivarse ni cambiar su propio rol |
| **RN-06** | Usuarios, tickets y activos nunca se borran. Se desactivan, se cancelan o se dan de baja |
| **RN-23** | No se desactiva a un usuario con activos a cargo ni a un técnico con tickets asignados sin resolver |
| **RN-26** | El documento y la fecha de nacimiento solo los ven el propio usuario y los administradores. Ningún reporte los incluye. Nadie usa el sistema sin aceptar la política de datos |

### 1.2 Tickets y tiempos

| Código | Regla |
|---|---|
| **RN-07** | La prioridad se calcula con impacto y urgencia. Nadie la escribe a mano |
| **RN-08** | Al crear el ticket se calculan las fechas límite de respuesta y de solución sumando las horas hábiles de su prioridad |
| **RN-09** | Son hábiles las horas de lunes a viernes entre 8:00 y 18:00, salvo festivos. Un día hábil equivale a 10 horas |
| **RN-10** | En espera el reloj se pausa. Al retomar, la fecha límite de solución se corre el mismo tiempo hábil que duró la pausa. La de respuesta no cambia |
| **RN-11** | Solo se permiten las transiciones de la tabla de la sección 2. Un ticket cerrado o cancelado es de solo lectura |
| **RN-12** | Un ticket se asigna solo a técnicos o administradores activos. La lista se ordena por menor cantidad de tickets sin resolver y, en caso de empate, por apellidos |
| **RN-13** | La primera respuesta ocurre con el primer comentario público de un técnico o administrador que no sea el solicitante, o con el primer paso a en proceso. Se registra una sola vez |
| **RN-14** | Para resolver se describe la solución con 20 a 2.000 caracteres |
| **RN-15** | El solicitante puede reabrir dentro de los 3 días hábiles siguientes a la resolución y debe explicar el motivo con 10 a 500 caracteres. Se reinician las fechas de solución y aumenta el contador de reaperturas |
| **RN-16** | Si pasan 3 días hábiles sin respuesta, el sistema cierra el ticket sin calificación. La revisión se ejecuta cada hora |
| **RN-17** | La calificación va de 1 a 5. Con 1 o 2 el comentario es obligatorio |
| **RN-18** | Máximo 5 archivos por ticket, de 5 MB cada uno, en formato JPG, PNG o PDF |
| **RN-19** | Los comentarios internos nunca llegan al solicitante, ni en pantalla ni en la respuesta de la API |
| **RN-20** | El solicitante solo ve sus tickets y sus activos. Técnicos y administradores ven todo |
| **RN-27** | Cambiar tiempos o festivos afecta los cálculos nuevos, no las fechas ya guardadas |
| **RN-28** | El solicitante cancela su ticket solo si está abierto. El administrador puede cancelar abiertos o asignados. Siempre se pide un motivo de 10 a 500 caracteres |

### 1.3 Activos, artículos y configuración

| Código | Regla |
|---|---|
| **RN-21** | Un activo tiene un solo responsable a la vez. Cada cambio de estado, responsable o sede genera un movimiento. La baja es definitiva |
| **RN-22** | El código sigue el formato `ALT-XXX-0000`, donde `XXX` es el prefijo del tipo. El código y el serial son únicos |
| **RN-24** | Los solicitantes solo ven artículos publicados. Técnicos y administradores ven también borradores y archivados |
| **RN-25** | Los registros de catálogo no se borran, se desactivan. Uno desactivado sigue visible en registros antiguos y no se ofrece en los nuevos |
| **RN-29** | Los avisos se generan según la tabla de la sección 9. Nadie recibe avisos de sus propias acciones |

---

## 2. Ciclo de vida del ticket

```mermaid
stateDiagram-v2
    [*] --> abierto: Crear
    abierto --> asignado: Asignar o tomar
    abierto --> cancelado: Cancelar
    asignado --> en_proceso: Iniciar atención
    asignado --> cancelado: Cancelar
    en_proceso --> en_espera: Pausar con motivo
    en_espera --> en_proceso: Retomar
    en_proceso --> resuelto: Registrar solución
    resuelto --> cerrado: Confirmar o cierre automático
    resuelto --> en_proceso: Reabrir con motivo
    cerrado --> [*]
    cancelado --> [*]
```

| Desde | Hacia | Quién | Condición | Efecto |
|---|---|---|---|---|
| — | `abierto` | Todos | Datos válidos | Calcula prioridad y fechas límite |
| `abierto` | `asignado` | Administrador o técnico que lo toma | Técnico activo | Guarda `id_tecnico` |
| `abierto` | `cancelado` | Solicitante del ticket, administrador | Motivo | Guarda `fecha_cierre` |
| `asignado` | `en_proceso` | Técnico asignado, administrador | — | Guarda `fecha_primera_respuesta` si está vacía |
| `asignado` | `cancelado` | Administrador | Motivo | Guarda `fecha_cierre` |
| `en_proceso` | `en_espera` | Técnico asignado, administrador | Motivo | Guarda `inicio_espera` |
| `en_espera` | `en_proceso` | Técnico asignado, administrador | — | Suma la pausa y corre la fecha límite |
| `en_proceso` | `resuelto` | Técnico asignado, administrador | Solución válida | Guarda `solucion` y `fecha_resolucion` |
| `resuelto` | `cerrado` | Solicitante del ticket o sistema | Calificación si es el solicitante | Guarda `fecha_cierre` |
| `resuelto` | `en_proceso` | Solicitante del ticket | Motivo y plazo vigente | Reinicia el ciclo del SLA |

Reasignar en `asignado`, `en_proceso` o `en_espera` cambia al técnico y conserva el estado. Solo lo hace el administrador.

**Implementación:** una tabla de transiciones en un solo archivo de JavaScript. Toda acción la consulta antes de guardar.

---

## 3. Cálculo de prioridad

| | Detalle |
|---|---|
| **Entrada** | `impacto` (`bajo`, `medio`, `alto`) y `urgencia` (`baja`, `media`, `alta`) |
| **Proceso** | Convertir cada valor a 1, 2 o 3, sumar y buscar en la tabla |
| **Salida** | Una de las cuatro prioridades |

El solicitante no ve esas palabras. Responde dos preguntas:

| Pregunta | Respuesta | Valor guardado | Puntos |
|---|---|---|---:|
| ¿A quién afecta? | Solo a mí | `impacto = bajo` | 1 |
| | A mi equipo o área | `impacto = medio` | 2 |
| | A toda la sede o la empresa | `impacto = alto` | 3 |
| ¿Puedes seguir trabajando? | Sí, sin problema | `urgencia = baja` | 1 |
| | Con dificultad | `urgencia = media` | 2 |
| | No puedo trabajar | `urgencia = alta` | 3 |

| Suma | Prioridad | Respuesta (horas hábiles) | Solución (horas hábiles) |
|---:|---|---:|---:|
| 6 | `critica` | 1 | 4 |
| 5 | `alta` | 2 | 10 |
| 4 | `media` | 4 | 20 |
| 2 o 3 | `baja` | 10 | 50 |

| Impacto \ Urgencia | Baja | Media | Alta |
|---|---|---|---|
| **Alto** | media | alta | crítica |
| **Medio** | baja | media | alta |
| **Bajo** | baja | baja | media |

```mermaid
flowchart TD
    A([Inicio]) --> B[/Leer impacto y urgencia/]
    B --> C{¿Valores válidos?}
    C -- No --> D[/Mostrar error de validación/] --> Z([Fin])
    C -- Sí --> E["suma = puntos de impacto + puntos de urgencia"]
    E --> F{¿suma = 6?}
    F -- Sí --> G[critica]
    F -- No --> H{¿suma = 5?}
    H -- Sí --> I[alta]
    H -- No --> J{¿suma = 4?}
    J -- Sí --> K[media]
    J -- No --> L[baja]
    G & I & K & L --> M[/Devolver prioridad/] --> Z
```

---

## 4. Cálculo de la fecha límite en horas hábiles

| | Detalle |
|---|---|
| **Entrada** | Fecha y hora de inicio, minutos por sumar, lista de festivos |
| **Proceso** | Avanzar por días hábiles y consumir los minutos disponibles de cada uno |
| **Salida** | Fecha y hora límite |

```mermaid
flowchart TD
    A([Inicio]) --> B[/"Leer inicio, minutos y festivos"/]
    B --> C["cursor = inicio<br/>pendientes = minutos"]
    C --> D{"¿cursor es sábado, domingo o festivo?"}
    D -- Sí --> E["cursor = día siguiente a las 8:00"] --> D
    D -- No --> F{"¿cursor antes de las 8:00?"}
    F -- Sí --> G["cursor = mismo día a las 8:00"] --> H
    F -- No --> I{"¿cursor es 18:00 o más tarde?"}
    I -- Sí --> E
    I -- No --> H["disponibles = minutos entre cursor y 18:00"]
    H --> J{"¿pendientes es menor o igual a disponibles?"}
    J -- No --> K["pendientes = pendientes - disponibles"] --> E
    J -- Sí --> L["limite = cursor + pendientes"]
    L --> M[/Devolver limite/] --> N([Fin])
```

### 4.1 Ejemplos verificables

Sirven como casos de las pruebas unitarias.

| Inicio | Horas | Resultado esperado | Qué comprueba |
|---|---:|---|---|
| Lunes 1 de febrero de 2027, 9:00 | 4 | Lunes 1 de febrero, 13:00 | Mismo día |
| Lunes 1 de febrero de 2027, 16:00 | 4 | Martes 2 de febrero, 10:00 | Paso al día siguiente |
| Viernes 5 de febrero de 2027, 17:00 | 2 | Lunes 8 de febrero, 9:00 | Fin de semana |
| Viernes 19 de marzo de 2027, 17:00 | 4 | Martes 23 de marzo, 11:00 | Festivo del lunes 22 |
| Sábado 6 de febrero de 2027, 11:00 | 1 | Lunes 8 de febrero, 9:00 | Creado en día no hábil |
| Lunes 1 de febrero de 2027, 8:00 | 10 | Lunes 1 de febrero, 18:00 | Límite exacto del día |
| Miércoles 3 de febrero de 2027, 6:30 | 1 | Miércoles 3 de febrero, 9:00 | Antes de la apertura |

La función inversa, **contar minutos hábiles entre dos fechas**, recorre los mismos días y suma los minutos disponibles. Se usa para pausas, semáforo y promedios.

---

## 5. Pausa y reanudación

| | Detalle |
|---|---|
| **Entrada** | `inicio_espera`, fecha actual y `fecha_limite_solucion` |
| **Proceso** | Contar los minutos hábiles de la pausa y sumarlos a la fecha límite |
| **Salida** | Nueva `fecha_limite_solucion`, `minutos_en_espera` acumulado e `inicio_espera` vacío |

**Ejemplo.** Límite: martes a las 15:00. Pausa: lunes de 16:00 a martes 9:00. La pausa hábil es de 2 horas el lunes y 1 el martes, 3 en total. Nuevo límite: martes a las 18:00.

## 6. Semáforo del SLA

El semáforo se calcula al consultar y no se guarda. El campo se llama `estado_sla`.

```mermaid
flowchart TD
    A([Inicio]) --> B{¿Estado del ticket?}
    B -- cancelado --> C[no_aplica]
    B -- "resuelto o cerrado" --> D{"¿fecha_resolucion antes o igual a<br/>fecha_limite_solucion?"}
    D -- Sí --> E[cumplido]
    D -- No --> F[incumplido]
    B -- en_espera --> G[en_pausa]
    B -- otro --> H{"¿Ya pasó fecha_limite_solucion?"}
    H -- Sí --> I[vencido]
    H -- No --> J["total = minutos hábiles de inicio_sla al límite<br/>restantes = minutos hábiles de ahora al límite"]
    J --> K{"¿restantes es 25 % o menos del total?"}
    K -- Sí --> L[por_vencer]
    K -- No --> M[en_tiempo]
```

| Valor | Texto en pantalla | Color | Ícono |
|---|---|---|---|
| `en_tiempo` | En tiempo | Verde | Círculo con visto |
| `por_vencer` | Por vencer | Ámbar | Reloj |
| `vencido` | Vencido | Rojo | Triángulo de alerta |
| `en_pausa` | En pausa | Gris | Pausa |
| `cumplido` | Cumplido | Verde | Visto |
| `incumplido` | Incumplido | Rojo | Equis |
| `no_aplica` | No aplica | Gris | Guion |

El color siempre va con texto e ícono para que el dato no dependa de distinguir colores.

**Reclasificar** un ticket recalcula ambas fechas desde `inicio_sla` con las horas de la nueva prioridad y suma a la de solución los `minutos_en_espera`. **Reabrir** fija `inicio_sla` en el momento actual, deja `minutos_en_espera` en cero, vacía `fecha_resolucion` y calcula una nueva fecha de solución. La fecha límite de respuesta no se modifica al reabrir.

---

## 7. Asignación sugerida

| | Detalle |
|---|---|
| **Entrada** | Técnicos y administradores activos con su cantidad de tickets en `asignado`, `en_proceso` y `en_espera` |
| **Proceso** | Ordenar de menor a mayor carga y, en empate, por apellidos |
| **Salida** | Lista ordenada. El primero se muestra como "Sugerido" |

```mermaid
flowchart TD
    A([Administrador abre asignar]) --> B[Consultar carga por técnico]
    B --> C[Ordenar por carga y apellidos]
    C --> D[/Mostrar lista con el primero sugerido/]
    D --> E[/Elegir técnico/]
    E --> F{¿Sigue activo?}
    F -- No --> G[/Avisar y actualizar lista/] --> B
    F -- Sí --> H{¿El ticket estaba abierto?}
    H -- Sí --> I[Cambiar a asignado]
    H -- No --> J[Conservar estado]
    I & J --> K[Guardar historial y avisar] --> L([Fin])
```

**Dos técnicos toman el mismo ticket.** La actualización exige que siga en `abierto`. Solo la primera cambia una fila. La segunda no cambia ninguna y el sistema responde que ya fue tomado.

## 8. Movimientos de activos

| Movimiento (`tipo`) | Estado de origen | Estado final | Datos necesarios | Quién |
|---|---|---|---|---|
| `registro` | — | `disponible` | Sede | Técnico, administrador |
| `asignacion` | `disponible` | `asignado` | Usuario activo | Técnico, administrador |
| `devolucion` | `asignado` | `disponible` | Observación | Técnico, administrador |
| `traslado` | `disponible`, `asignado` | El mismo | Sede distinta | Técnico, administrador |
| `reparacion` | `disponible`, `asignado` | `en_reparacion` | Observación. Retira al responsable | Técnico, administrador |
| `retorno_reparacion` | `en_reparacion` | `disponible` | Observación | Técnico, administrador |
| `baja` | `disponible`, `en_reparacion` | `dado_de_baja` | Observación | Administrador |

Un equipo asignado se devuelve antes de darlo de baja. Así siempre queda constancia de quién lo entregó.

## 9. Avisos internos

| Evento | Quién lo recibe | Texto |
|---|---|---|
| Registro de usuario pendiente | Administradores | `Paola Rentería solicitó acceso a Setto` |
| Ticket creado | Administradores | `Nuevo ticket TK-000123: No imprime la guía` |
| Ticket asignado o tomado | Técnico y solicitante | `TK-000123 fue asignado a Camilo Ospina` |
| Comentario público | La otra parte (solicitante o técnico) | `Nuevo comentario en TK-000123` |
| Ticket en espera | Solicitante | `TK-000123 está en espera: falta el modelo del cargador` |
| Ticket resuelto | Solicitante | `TK-000123 fue resuelto. Confirma si quedó bien` |
| Ticket reabierto | Técnico asignado | `TK-000123 fue reabierto` |
| Ticket cerrado | Técnico asignado | `TK-000123 fue cerrado` |
| Ticket cancelado | Técnico asignado, si existe, y solicitante | `TK-000123 fue cancelado` |

Lo que sigue a los dos puntos en el aviso de espera es el motivo que escribió el técnico, recortado para que el aviso no pase de 250 caracteres.

## 10. Validaciones de datos

| Dato | Regla | Mensaje |
|---|---|---|
| Correo | Formato válido y dominio `altavela.com.co` | Usa tu correo @altavela.com.co |
| Nombres y apellidos | 2 a 80 caracteres, letras, espacios, guion y apóstrofo | Escribe solo letras |
| Número de documento | 6 a 10 dígitos | Escribe la cédula sin puntos |
| Fecha de nacimiento | Fecha real y edad entre 18 y 100 años | Debes ser mayor de 18 años |
| Teléfono | 10 dígitos | Escribe los 10 dígitos |
| Título del ticket | 8 a 120 caracteres | Resume el problema en al menos 8 caracteres |
| Descripción | 15 a 2.000 caracteres | Cuéntanos un poco más |
| Costo de compra | 0 a 9.999.999.999,99 | Escribe un valor en pesos, sin signos |
| Fin de garantía | Igual o posterior a la compra | La garantía no puede terminar antes de la compra |
| Código de activo | Formato `ALT-XXX-0000` | Usa el formato ALT-PCE-0001 |

Los espacios al inicio y al final se eliminan antes de validar. El correo se guarda en minúsculas.

## 11. Flujo de inicio de sesión

```mermaid
flowchart TD
    A([Inicio]) --> B[/Leer correo y contraseña/]
    B --> C{¿Existe el usuario?}
    C -- No --> X[/"Correo o contraseña incorrectos"/] --> Z([Fin])
    C -- Sí --> D{¿Está bloqueado?}
    D -- Sí --> E[/"Intenta de nuevo en 15 minutos"/] --> Z
    D -- No --> F{¿Contraseña correcta?}
    F -- No --> G[Sumar intento fallido]
    G --> H{¿Llegó a 5?}
    H -- Sí --> I[Bloquear 15 minutos] --> E
    H -- No --> X
    F -- Sí --> J{¿Estado activo?}
    J -- No --> K[/Informar cuenta pendiente o inactiva/] --> Z
    J -- Sí --> L[Reiniciar intentos y guardar último acceso]
    L --> M[Emitir credencial de sesión]
    M --> N{"¿Debe cambiar contraseña<br/>o aceptar la política?"}
    N -- Sí --> O[/Abrir cambio obligatorio/] --> Z
    N -- No --> P[/Abrir inicio/] --> Z
```

## 12. Indicadores

| Indicador | Cálculo |
|---|---|
| Cumplimiento del SLA | Tickets resueltos o cerrados con `fecha_resolucion` dentro del límite ÷ total de resueltos o cerrados × 100 |
| Tiempo promedio de solución | Promedio de minutos hábiles entre `inicio_sla` y `fecha_resolucion`, menos `minutos_en_espera`, expresado en horas |
| Tiempo promedio de primera respuesta | Promedio de minutos hábiles entre `creado_en` y `fecha_primera_respuesta`, en horas |
| Satisfacción | Promedio de `calificacion` de los tickets calificados |
| Tickets vencidos | Tickets en `abierto`, `asignado` o `en_proceso` con la fecha límite de solución pasada |

Los indicadores por fecha usan `creado_en`. Si no hay datos, se muestra un guion y no un cero.
