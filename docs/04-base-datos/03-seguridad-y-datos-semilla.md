# Seguridad de datos y datos semilla

> Setto · Versión 1.0 · 24 de diciembre de 2026

## 1. Políticas de seguridad

### 1.1 Integridad: los datos son correctos

| Política | Cómo se aplica |
|---|---|
| Relaciones siempre válidas | Claves foráneas con `RESTRICT` |
| Valores permitidos | `ENUM`, `CHECK`, `NOT NULL` y `UNIQUE` |
| Cambios completos o ninguno | Transacciones al crear tickets, cambiar estados y mover activos |
| Cambios simultáneos | La actualización incluye el estado esperado. Si no cambia ninguna fila, se informa el conflicto |
| Historia inalterable | La cuenta de la aplicación no puede modificar `historial_tickets` ni `movimientos_activo` |
| Doble validación | La interfaz orienta y el servidor decide |

### 1.2 Confidencialidad: solo ve quien debe

| Política | Cómo se aplica |
|---|---|
| Contraseñas irrecuperables | bcrypt con costo 10. Nadie puede leerlas, ni el administrador |
| Mínimo privilegio | Tres cuentas de base de datos con permisos distintos |
| Datos personales limitados | Documento y fecha de nacimiento solo para el dueño y administradores |
| Transporte cifrado | HTTPS hacia el usuario. MySQL solo en la red interna |
| Copias protegidas | Archivo cifrado antes de salir del servidor |
| Registros sin datos sensibles | Los registros técnicos no guardan contraseñas, credenciales ni documentos |
| Datos de prueba ficticios | Está prohibido copiar datos reales a los equipos del equipo de desarrollo |

### 1.3 Disponibilidad: los datos están cuando se necesitan

| Política | Cómo se aplica |
|---|---|
| Copia diaria | Todos los días a las 23:00, base de datos y adjuntos |
| Restauración comprobada | Simulacro cada tres meses |
| Objetivos | Pérdida máxima de 24 horas y recuperación en 4 horas |
| Vigilancia | Consulta periódica a `GET /api/v1/salud` |

El procedimiento está en [Respaldo y continuidad](../09-operacion/02-respaldo-y-continuidad.md).

## 2. Cuentas y privilegios de MySQL

| Cuenta | La usa | Privilegios | Desde dónde |
|---|---|---|---|
| `setto_app` | La API | `SELECT` en todas las tablas. `INSERT` en todas, menos `roles` y `prioridades`. `UPDATE` en todas, menos `roles`, `festivos`, `adjuntos`, `comentarios`, `historial_tickets` y `movimientos_activo`. `DELETE` solo en `festivos` | Red interna |
| `setto_migracion` | El ejecutor de migraciones y semillas | Todos los privilegios, solo sobre la base `setto` | Red interna, durante un despliegue |
| `setto_respaldo` | La copia diaria | `SELECT`, `SHOW VIEW`, `TRIGGER` y `LOCK TABLES` | Red interna |
| `root` | Emergencias | Todos | Solo dentro del servidor |

Cada cuenta tiene contraseña distinta de al menos 20 caracteres, guardada como variable de entorno.

## 3. Datos personales (Ley 1581 de 2012)

| Dato | Finalidad | Quién lo ve | Conservación |
|---|---|---|---|
| Nombres, apellidos y correo | Identificar a quien pide y atiende | Usuarios autorizados | Mientras exista la relación laboral y 2 años más |
| Teléfono | Contactar durante la atención | Técnicos y administradores | Igual |
| Documento y fecha de nacimiento | Verificar identidad por teléfono | Dueño y administradores | Se reemplazan por valores anónimos 2 años después del retiro |

| Principio | Cumplimiento |
|---|---|
| Autorización | Casilla obligatoria sin marcar por defecto y fecha en `politica_aceptada_en` |
| Finalidad | Explicada junto a cada dato en el formulario |
| Acceso y corrección | Pantalla "Mi perfil" y solicitud a la coordinación de TI |
| Responsable | Distribuidora Altavela S.A.S. |
| Encargado | Nodo Tres Software S.A.S., durante el soporte |

Los tickets se conservan aunque la persona se retire, porque son evidencia del servicio. La anonimización reemplaza nombre, documento, correo y teléfono, y mantiene el identificador.

## 4. Contraseñas y secretos

| Elemento | Estrategia |
|---|---|
| Contraseña de usuario | 10 a 72 caracteres, con letra y número. Se guarda el resumen |
| Contraseña temporal | 12 caracteres al azar. Se muestra una vez y obliga a cambiarla |
| Secreto de la credencial | Mínimo 48 caracteres al azar, distinto en cada entorno |
| Archivos `.env` | Fuera del repositorio. Se comparte `.env.ejemplo` sin valores reales |
| Cambio de secretos | Cada 6 meses y cuando alguien deja el equipo |

---

## 5. Datos semilla de configuración

Se cargan en todos los entornos.

### 5.1 `roles`

| id | nombre | descripcion |
|---:|---|---|
| 1 | solicitante | Reporta problemas y consulta sus tickets y equipos |
| 2 | tecnico | Atiende tickets, administra activos y escribe artículos |
| 3 | administrador | Coordina el servicio y configura el sistema |

### 5.2 `sedes`

| id | nombre | ciudad | direccion |
|---:|---|---|---|
| 1 | Principal | Bogotá | Zona industrial de Fontibón |
| 2 | Medellín | Medellín | Sector Guayabal |
| 3 | Cali | Cali | Sector Acopi |
| 4 | Barranquilla | Barranquilla | Vía 40 |

### 5.3 `areas`

| id | nombre | id | nombre |
|---:|---|---:|---|
| 1 | Gerencia General | 5 | Financiera y Contable |
| 2 | Comercial | 6 | Talento Humano |
| 3 | Logística y Bodega | 7 | Tecnología |
| 4 | Compras | 8 | Servicio al Cliente |

### 5.4 `categorias`

| id | nombre | descripcion |
|---:|---|---|
| 1 | Acceso y contraseñas | No puedo entrar a un sistema |
| 2 | Impresoras | No imprime, atasco o tóner |
| 3 | Internet y red | Sin conexión o conexión lenta |
| 4 | Computador | Lento, no enciende o hace ruido |
| 5 | Programas | Instalar, actualizar o corregir |
| 6 | Correo | Envío, recepción o espacio |
| 7 | Celulares y lectores | Equipos móviles y lectores de bodega |
| 8 | Otro | No sé dónde ubicarlo |

### 5.5 `prioridades`

| id | nombre | nivel | horas_respuesta | horas_solucion |
|---:|---|---:|---:|---:|
| 1 | critica | 1 | 1 | 4 |
| 2 | alta | 2 | 2 | 10 |
| 3 | media | 3 | 4 | 20 |
| 4 | baja | 4 | 10 | 50 |

### 5.6 `tipos_activo`

| id | nombre | prefijo | id | nombre | prefijo |
|---:|---|---|---:|---|---|
| 1 | Computador de escritorio | PCE | 5 | Celular | CEL |
| 2 | Portátil | PTL | 6 | Lector de códigos | LEC |
| 3 | Monitor | MON | 7 | Equipo de red | RED |
| 4 | Impresora | IMP | 8 | Otro | OTR |

### 5.7 `festivos` de Colombia en 2027

| Fecha | Nombre | Fecha | Nombre |
|---|---|---|---|
| 2027-01-01 | Año Nuevo | 2027-07-05 | San Pedro y San Pablo |
| 2027-01-11 | Reyes Magos | 2027-07-20 | Independencia |
| 2027-03-22 | San José | 2027-08-07 | Batalla de Boyacá |
| 2027-03-25 | Jueves Santo | 2027-08-16 | Asunción |
| 2027-03-26 | Viernes Santo | 2027-10-18 | Día de la Raza |
| 2027-05-01 | Día del Trabajo | 2027-11-01 | Todos los Santos |
| 2027-05-10 | Ascensión | 2027-11-15 | Independencia de Cartagena |
| 2027-05-31 | Corpus Christi | 2027-12-08 | Inmaculada Concepción |
| 2027-06-07 | Sagrado Corazón | 2027-12-25 | Navidad |

El administrador agrega los festivos de cada año nuevo en diciembre.

---

## 6. Datos semilla de demostración

Se cargan solo en desarrollo y pruebas. **Nunca en producción.** Las personas, cédulas y teléfonos son ficticios.

### 6.1 Usuarios

| id | Nombre | Correo | Rol | Área | Sede | Estado |
|---:|---|---|---|---|---|---|
| 1 | Luisa Fernanda Cárdenas | luisa.cardenas@altavela.com.co | administrador | Tecnología | Principal | activo |
| 2 | Camilo Ospina | camilo.ospina@altavela.com.co | tecnico | Tecnología | Principal | activo |
| 3 | Sandra Mejía | sandra.mejia@altavela.com.co | tecnico | Tecnología | Medellín | activo |
| 4 | Paola Rentería | paola.renteria@altavela.com.co | solicitante | Comercial | Medellín | activo |
| 5 | Yesid Barrios | yesid.barrios@altavela.com.co | solicitante | Logística y Bodega | Barranquilla | activo |
| 6 | Andrés Salcedo | andres.salcedo@altavela.com.co | solicitante | Financiera y Contable | Cali | activo |
| 7 | Natalia Rojas | natalia.rojas@altavela.com.co | solicitante | Compras | Principal | pendiente |

| id | numero_documento | fecha_nacimiento | telefono |
|---:|---|---|---|
| 1 | 1000000001 | 1985-04-12 | 3000000001 |
| 2 | 1000000002 | 1993-08-25 | 3000000002 |
| 3 | 1000000003 | 1990-02-17 | 3000000003 |
| 4 | 1000000004 | 1996-11-03 | 3000000004 |
| 5 | 1000000005 | 1978-06-30 | 3000000005 |
| 6 | 1000000006 | 1988-09-14 | 3000000006 |
| 7 | 1000000007 | 1999-01-21 | 3000000007 |

Todos comparten una contraseña de demostración que cada integrante define en la variable `CONTRASENA_DEMO` de su archivo `.env`. No se escribe en ningún documento. Los usuarios activos tienen la política aceptada.

### 6.2 Activos

| id | Código | Tipo | Marca y modelo | Serial | Sede | Responsable | Estado |
|---:|---|---|---|---|---|---|---|
| 1 | ALT-PTL-0001 | Portátil | Lenovo ThinkPad E14 | DEMO-PTL-001 | Principal | Luisa Fernanda Cárdenas | asignado |
| 2 | ALT-PTL-0002 | Portátil | HP ProBook 440 | DEMO-PTL-002 | Medellín | Paola Rentería | asignado |
| 3 | ALT-PCE-0001 | Computador de escritorio | Dell OptiPlex 7010 | DEMO-PCE-001 | Cali | Andrés Salcedo | asignado |
| 4 | ALT-IMP-0001 | Impresora | Zebra ZD421 | DEMO-IMP-001 | Barranquilla | Yesid Barrios | asignado |
| 5 | ALT-LEC-0001 | Lector de códigos | Honeywell Voyager 1470g | DEMO-LEC-001 | Barranquilla | — | disponible |
| 6 | ALT-MON-0001 | Monitor | LG 24MR400 | DEMO-MON-001 | Principal | — | disponible |
| 7 | ALT-CEL-0001 | Celular | Samsung Galaxy A35 | DEMO-CEL-001 | Principal | — | en_reparacion |
| 8 | ALT-PCE-0002 | Computador de escritorio | Dell OptiPlex 3020 | DEMO-PCE-002 | Principal | — | dado_de_baja |

### 6.3 Tickets

Uno por cada situación que se necesita ver en pantalla. Las fechas se calculan al cargar la semilla, tomando como referencia el momento de ejecución.

| id | Título | Solicitante | Técnico | Impacto y urgencia | Prioridad | Estado | Situación |
|---:|---|---|---|---|---|---|---|
| 1 | No imprime la guía de despacho | Yesid Barrios | — | medio, alta | alta | abierto | En tiempo |
| 2 | No puedo entrar al sistema de pedidos | Paola Rentería | Sandra Mejía | bajo, alta | media | asignado | Por vencer |
| 3 | El computador está muy lento | Andrés Salcedo | Camilo Ospina | bajo, media | baja | en_proceso | Vencido |
| 4 | Instalar el programa de facturación | Andrés Salcedo | Camilo Ospina | bajo, baja | baja | en_espera | En pausa |
| 5 | Sin internet en la bodega | Yesid Barrios | Camilo Ospina | alto, alta | critica | resuelto | Espera confirmación |
| 6 | Cambio de tóner en Comercial | Paola Rentería | Sandra Mejía | medio, media | media | cerrado | Calificado con 5 |

El ticket 4 es de tipo `solicitud`. Los demás son `incidente`. El ticket 1 tiene como equipo el activo 4.

### 6.4 Artículos

| id | Título | Categoría | Estado |
|---:|---|---|---|
| 1 | Cómo quitar un atasco de papel en la impresora de guías | Impresoras | publicado |
| 2 | Qué hacer si olvidaste tu contraseña | Acceso y contraseñas | publicado |
| 3 | Cómo conectarte a la red de invitados | Internet y red | borrador |

## 7. Datos para la prueba de rendimiento

Un archivo de JavaScript genera 250 usuarios, 420 activos y 10.000 tickets con 40.000 comentarios, siempre con los mismos valores para que las mediciones se puedan comparar. Se ejecuta solo en el entorno de ensayo.
