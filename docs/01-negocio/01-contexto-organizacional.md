# Contexto organizacional y procesos

> Setto · Versión 1.0 · 24 de diciembre de 2026

## 1. La empresa

**Distribuidora Altavela S.A.S.** compra productos de ferretería y hogar a fabricantes nacionales e importadores, los almacena y los vende a ferreterías, almacenes de cadena regionales y constructoras.

| Dato | Valor |
|---|---|
| Fundación | 2004, en Bogotá |
| Empleados | 320 |
| Empleados con cuenta corporativa | 250 |
| Activos tecnológicos | 420 |
| Correo corporativo | `@altavela.com.co` |

**Misión.** Llevar a tiempo los productos que construyen y mejoran los hogares colombianos, con un servicio cercano a cada ferretería.

**Visión.** Ser en 2030 la distribuidora mediana con mejor cumplimiento de entregas del país, apoyada en procesos simples y tecnología confiable.

### 1.1 Sedes

| Sede | Ciudad | Función | Empleados | Con cuenta | Activos | Técnicos |
|---|---|---|---:|---:|---:|---:|
| Principal | Bogotá | Administración, ventas y bodega central | 140 | 120 | 190 | 2 |
| Medellín | Medellín | Ventas y bodega regional | 70 | 55 | 90 | 1 |
| Cali | Cali | Ventas y bodega regional | 60 | 45 | 80 | 1 |
| Barranquilla | Barranquilla | Ventas, bodega y recepción de importaciones | 50 | 30 | 60 | 1 |
| **Total** | | | **320** | **250** | **420** | **5** |

La coordinadora de TI trabaja en la sede Principal y completa el equipo de seis personas.

### 1.2 Estructura

```mermaid
flowchart TD
    GG[Gerencia General] --> GAF[Gerencia Administrativa y Financiera]
    GG --> COM[Comercial]
    GG --> LOG[Logística y Bodega]
    GAF --> FIN[Financiera y Contable]
    GAF --> TH[Talento Humano]
    GAF --> CMP[Compras]
    GAF --> TI[Tecnología]
    COM --> SC[Servicio al Cliente]
```

### 1.3 Áreas y su relación con el sistema

| Área | Uso principal de tecnología | Relación con Setto |
|---|---|---|
| Gerencia General | Informes y correo | Solicita soporte |
| Comercial | Sistema de pedidos, celulares | Solicita soporte. Una falla detiene ventas |
| Logística y Bodega | Lectores, impresoras de guías | Solicita soporte. Una falla detiene despachos |
| Compras | Hojas de cálculo, portales de proveedores | Solicita soporte y compra equipos |
| Financiera y Contable | Sistema contable, bancos | Solicita soporte. Usa el inventario para la revisoría |
| Talento Humano | Nómina, ingresos y retiros | Solicita equipos al ingreso y su devolución al retiro |
| Servicio al Cliente | Telefonía y correo | Solicita soporte |
| Tecnología | Todo lo anterior | Atiende tickets y administra el inventario |

---

## 2. Visión sistémica

### 2.1 El soporte como sistema

| Elemento | En Setto |
|---|---|
| **Entradas** | Reportes de problemas, solicitudes, datos de equipos, datos de usuarios |
| **Proceso** | Registrar, priorizar, asignar, atender, resolver y medir |
| **Salidas** | Problemas resueltos, hojas de vida de equipos, artículos, indicadores |
| **Retroalimentación** | Calificación del solicitante, tickets reabiertos y cumplimiento de tiempos |
| **Entorno** | Áreas de la empresa, proveedores de garantía, normas de protección de datos |
| **Control** | Reglas de negocio, permisos por rol e historial |

Setto es un sistema **abierto**, porque intercambia información con las áreas; **artificial**, porque lo diseñan personas; y **dinámico**, porque cambia de estado con cada atención.

### 2.2 Fronteras

```mermaid
flowchart LR
    subgraph Entorno["Entorno (fuera del sistema)"]
        SC[Sistema contable]
        PG[Proveedores de garantía]
        CO[Correo corporativo]
        RRHH[Nómina]
    end
    subgraph Frontera["Frontera de Setto"]
        T[Tickets y SLA]
        I[Inventario]
        K[Base de conocimiento]
        U[Usuarios]
        R[Reportes]
    end
    SOL((Solicitante)) --> T
    SOL --> K
    TEC((Técnico)) --> T
    TEC --> I
    ADM((Administrador)) --> R
    ADM --> U
    R -. "archivo CSV descargado<br/>por una persona" .-> SC
    I -. "gestión manual<br/>de garantías" .-> PG
    RRHH -. "aviso de ingresos<br/>y retiros" .-> U
```

Las líneas punteadas son intercambios que hace una persona. En esta versión no hay integraciones automáticas con otros sistemas, por eso Setto puede instalarse y operar sin depender de terceros.

---

## 3. Interesados

| Interesado | Cargo | Interés | Influencia | Cómo se le involucra |
|---|---|---|---|---|
| Mónica Restrepo Aguilar | Gerente general | Continuidad del negocio | Alta | Informe al cierre de cada mes |
| Hernán Darío Quintero | Gerente administrativo y financiero, patrocinador | Costo y control de activos | Alta | Aprueba propuesta, pagos y entrega final |
| Luisa Fernanda Cárdenas | Coordinadora de TI, dueña del producto | Orden, tiempos e indicadores | Alta | Revisión cada dos semanas |
| Camilo Ospina | Técnico de soporte en Bogotá | Menos interrupciones | Media | Prueba los flujos de atención |
| Yesid Barrios | Jefe de bodega en Barranquilla | Que no se detengan los despachos | Media | Prueba la versión móvil |
| Paola Rentería | Asistente comercial en Medellín | Saber en qué va su solicitud | Media | Prueba los flujos de solicitante |
| Empleados con cuenta | Todas las áreas | Atención rápida y clara | Baja | Encuesta y capacitación |
| Nodo Tres Software S.A.S. | Proveedor | Entrega dentro del plazo | Alta | Ejecuta el proyecto |

---

## 4. Mapa de procesos

### 4.1 Procesos de la empresa que toca el sistema

```mermaid
flowchart TB
    subgraph E["Procesos estratégicos"]
        E1[Planeación] ~~~ E2[Gestión de indicadores]:::toca
    end
    subgraph M["Procesos misionales"]
        M1[Compras] --> M2[Almacenamiento] --> M3[Ventas] --> M4[Despacho] --> M5[Servicio al cliente]
    end
    subgraph A["Procesos de apoyo"]
        A1[Soporte tecnológico]:::toca ~~~ A2[Administración de activos TI]:::toca ~~~ A3[Talento humano]:::parcial ~~~ A4[Contabilidad]
    end
    E --> M
    A --> M
    classDef toca fill:#0F766E,color:#FFFFFF,stroke:#0F766E
    classDef parcial fill:#F59E0B,color:#1F2937,stroke:#F59E0B
```

En verde, los procesos que Setto cambia directamente. En ámbar, el que se relaciona por ingresos y retiros de personal.

### 4.2 Proceso actual de soporte

```mermaid
flowchart TD
    A([Empleado con un problema]) --> B{¿Por dónde avisa?}
    B --> C[WhatsApp]
    B --> D[Correo]
    B --> E[Llamada o pasillo]
    C --> F[El técnico lo recuerda o lo anota]
    D --> F
    E --> F
    F --> G{¿Lo atiende?}
    G -- Sí --> H[Resuelve sin dejar registro]
    G -- "Se olvida" --> I[El empleado insiste por otro canal]
    I --> B
    H --> J([Nadie mide tiempo ni satisfacción])
```

**Puntos críticos:** entrada dispersa, prioridad según quien insiste más, sin relación con el equipo afectado y sin evidencia de cierre.

### 4.3 Proceso propuesto

```mermaid
flowchart TD
    A([Empleado con un problema]) --> B[Escribe el título en Setto]
    B --> C{¿Un artículo lo resuelve?}
    C -- Sí --> D([Resuelto sin ticket])
    C -- No --> E[Completa el ticket]
    E --> F[El sistema calcula prioridad y fechas límite]
    F --> G[Coordinación asigna o un técnico lo toma]
    G --> H[El técnico atiende y comenta]
    H --> I{¿Falta algo externo?}
    I -- Sí --> J[En espera: el reloj se pausa] --> H
    I -- No --> K[Registra la solución]
    K --> L{¿El solicitante confirma?}
    L -- Sí --> M[Califica y cierra]
    L -- No --> H
    L -- "No responde en 3 días hábiles" --> N[Cierre automático]
    M --> O([Indicadores actualizados])
    N --> O
```

### 4.4 Proceso propuesto de activos

```mermaid
flowchart LR
    A[Compra o carga inicial] --> B[Registro con código y etiqueta QR]
    B --> C[Disponible]
    C --> D[Asignado a una persona]
    D --> C
    C --> E[En reparación]
    D --> E
    E --> C
    C --> F([Dado de baja])
    E --> F
```

Cada flecha genera un movimiento con fecha, responsable y observación. Esa secuencia es la hoja de vida del equipo.

---

## 5. Elementos que intervienen

| Elemento | Tipo | Responsable | Se relaciona con |
|---|---|---|---|
| Solicitante | Persona | Cada jefe de área | Tickets, activos a cargo, artículos |
| Técnico | Persona | Coordinación de TI | Tickets, activos, artículos |
| Coordinadora de TI | Persona | Gerencia Administrativa | Usuarios, catálogos, reportes |
| Ticket | Información | Técnico asignado | Solicitante, activo, categoría, prioridad |
| Activo | Bien físico e información | Usuario asignado y Tecnología | Sede, usuario, movimientos, tickets |
| Hojas de cálculo de inventario | Información existente | Tecnología | Se migran una sola vez |
| Horario hábil y festivos | Regla | Coordinación de TI | Fechas límite |
| Política de datos personales | Regla | Talento Humano | Registro de usuarios |
