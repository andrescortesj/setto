# Setto — Mesa de ayuda e inventario TI

> Documento maestro del proyecto · Versión 1.0 · 24 de diciembre de 2026
> Cliente: Distribuidora Altavela S.A.S. · Proveedor: Nodo Tres Software S.A.S.

Este archivo es la puerta de entrada al proyecto. Resume las decisiones y dice en qué documento está el detalle. Si algo de aquí contradice a un documento especializado, manda el documento especializado y se corrige este archivo.

---

## 1. Visión ejecutiva

**Setto** es una aplicación web, usable desde el celular e instalable en Android, que centraliza las solicitudes de soporte tecnológico y el inventario de equipos de una empresa mediana. Cualquier empleado reporta un problema en menos de dos minutos, sabe siempre en qué va y califica la atención. El área de TI trabaja con prioridades y tiempos claros, y conoce qué equipos tiene, dónde están y quién los usa.

### Problema

Distribuidora Altavela S.A.S. recibe en promedio **310 solicitudes de soporte al mes** por WhatsApp, correo, llamadas y pasillo. No hay un registro único:

| Síntoma | Dato levantado |
|---|---|
| Solicitudes sin registro de cierre | 27 de cada 100 |
| Tiempo promedio hasta la primera respuesta | 9 horas hábiles |
| Empleados que nunca saben en qué va su solicitud | 45 % |
| Equipos con datos inconsistentes en las hojas de cálculo | 18 de cada 100 |

### Solución

Un solo lugar con siete módulos que comparten datos: el ticket sabe qué equipo falla, el equipo sabe cuántas veces ha fallado y la coordinación ve los tiempos sin armar informes a mano.

### Metas a seis meses de la puesta en marcha

| Indicador | Hoy | Meta |
|---|---|---|
| Solicitudes registradas y con cierre | 73 % | 100 % |
| Primera respuesta promedio | 9 h hábiles | 4 h hábiles o menos |
| Cumplimiento del tiempo de solución (SLA) | No se mide | 85 % o más |
| Equipos con datos inconsistentes | 18 % | 3 % o menos |
| Satisfacción promedio | No se mide | 4,2 de 5 o más |

---

## 2. Empresas del proyecto

| | Cliente | Proveedor |
|---|---|---|
| Nombre | **Distribuidora Altavela S.A.S.** | **Nodo Tres Software S.A.S.** |
| Actividad | Distribución mayorista de productos de ferretería y hogar | Desarrollo de software a la medida |
| Tamaño | 320 empleados, 250 con cuenta corporativa | 3 integrantes |
| Ubicación | Bogotá (principal), Medellín, Cali y Barranquilla | Bogotá, trabajo remoto |
| Contacto | Luisa Fernanda Cárdenas, Coordinación de TI | Integrante 1, líder técnico |

Las empresas, personas, dominios, proveedores locales y cotizaciones son ficticios y se crearon para este proyecto. Las tecnologías, licencias y leyes citadas son reales.

---

## 3. Alcance

### 3.1 Dentro del alcance (MVP completo)

| Módulo | Qué incluye |
|---|---|
| **M1. Acceso y usuarios** | Registro con correo corporativo y aprobación, inicio de sesión, cambio y restablecimiento de contraseña, perfil, administración de usuarios |
| **M2. Tickets** | Crear, clasificar, asignar, comentar, adjuntar, poner en espera, resolver, calificar, reabrir, cierre automático e historial |
| **M3. Tiempos de atención (SLA)** | Prioridad calculada, fechas límite en horas hábiles, festivos, pausa y semáforo |
| **M4. Inventario de activos** | Registro de equipos, asignación, traslado, reparación, baja, hoja de vida y etiqueta QR |
| **M5. Base de conocimiento** | Artículos de autoayuda, búsqueda y sugerencias al crear un ticket |
| **M6. Tablero y reportes** | Indicadores con filtros y exportación a CSV |
| **M7. Configuración y avisos** | Sedes, áreas, categorías, tipos de activo, prioridades, festivos y notificaciones internas |

### 3.2 Fuera del alcance

| Se deja fuera | Por qué |
|---|---|
| Descubrimiento automático de equipos en la red | Exige agentes instalados en cada equipo. 420 activos se administran bien con registro manual, carga inicial y QR |
| Compras, contratos, licencias y contabilidad de activos | Ya se manejan en el sistema contable de la empresa |
| Chat en vivo, telefonía y bot de WhatsApp | Volvería a repartir la información en varios canales, que es el problema original |
| Correo electrónico de avisos | Requiere un servicio de correo y su mantenimiento. Los avisos internos cubren la necesidad |
| Inicio de sesión con Google o Microsoft | Depende de configuración externa. Se puede agregar sin rediseñar |
| Varias empresas en una misma instalación | El cliente es uno solo |
| Aplicación para iOS | Los celulares corporativos son Android. En iPhone se usa la versión web |
| Modelos propios de inteligencia artificial | No hay datos históricos confiables para entrenar ni necesidad que lo justifique |

**Mejora opcional posterior:** sugerir la categoría del ticket con un servicio externo de lenguaje. La primera versión resuelve la autoayuda con búsqueda de texto de la propia base de datos, que es suficiente y no tiene costo.

### 3.3 Regla de control de cambios

Toda idea nueva se anota en el tablero con la etiqueta `idea-futura`. Entra al proyecto solo si reemplaza una historia de tamaño igual o mayor y los tres integrantes lo aprueban en la planeación.

---

## 4. Roles de usuario del sistema

| Rol (valor en el sistema) | Quién es | Qué hace |
|---|---|---|
| **Solicitante** (`solicitante`) | Cualquier empleado con cuenta corporativa | Crea tickets, sigue su avance, confirma la solución, consulta artículos y ve los equipos a su cargo |
| **Técnico** (`tecnico`) | Personal de soporte | Toma y atiende tickets, administra activos y escribe artículos |
| **Administrador** (`administrador`) | Coordinación de TI | Todo lo anterior, más asignar tickets, usuarios, catálogos, tiempos de atención y reportes completos |

La matriz detallada de permisos está en [Especificación de requisitos](docs/02-requisitos/01-especificacion-requisitos.md#25-matriz-de-permisos).

---

## 5. Stack definitivo

Único lenguaje de programación: **JavaScript (ES6+)**. HTML, CSS y SQL se usan solo donde la plataforma los exige. No se usa TypeScript.

| Capa | Herramienta única | Versión | Por qué |
|---|---|---|---|
| Entorno de ejecución | Node.js | 26 LTS | Mismo lenguaje en navegador y servidor |
| Interfaz web | React con Vite | 19.3 y 8.4 | El modelo de componentes es fácil de repartir y tiene abundante documentación |
| Navegación | React Router | 8.5 | Estándar de hecho en React |
| Estilos y componentes | Bootstrap mediante React-Bootstrap | 5.3 y 2.10 | Botones, tablas, formularios y ventanas ya hechos y accesibles: se escribe poco CSS |
| API REST | Express | 5.3 | El marco de Node más simple de leer |
| Validación | Zod | 4.6 | Reglas declarativas y mensajes en español |
| Base de datos | MySQL Community | 8.4 LTS | El dominio es relacional y la herramienta visual es gratuita |
| Acceso a datos | mysql2 con SQL parametrizado | 3.27 | Sin ORM: se aprende SQL y no una capa adicional |
| Móvil | Capacitor sobre la misma aplicación React | 9.2 | Un solo código produce la web responsiva y el APK de Android |
| Pruebas unitarias y de integración | Vitest (con Supertest y Testing Library) | 5.1 | Un solo ejecutor para cliente y servidor |
| Pruebas de API | Postman | Vigente | Visual, ideal para principiantes |
| Pruebas funcionales (E2E) | Playwright | 1.66 | Graba y repite recorridos en navegadores reales |
| Pruebas de rendimiento | autocannon | 9.0 | Herramienta de una sola orden en JavaScript |
| Calidad de código | ESLint y Prettier | 10 y 3.10 | Detecta errores y unifica el formato |
| Versiones | Git y GitHub | 2.56 o superior | Estándar del sector, con integración continua incluida |
| Contenedores | Docker con Compose | Vigente | Mismo entorno en ensayo y producción |
| Servidor web de producción | Caddy | 2.11 | Certificado HTTPS automático con muy poca configuración |
| Sistema operativo de producción | Ubuntu Server | 24.04 LTS | Soporte prolongado y amplia documentación |

Las versiones se fijan al crear el proyecto y no se cambian durante el desarrollo, salvo parches de seguridad. La justificación completa está en [Arquitectura](docs/03-diseno/03-arquitectura.md).

---

## 6. Arquitectura en una página

```mermaid
flowchart LR
    subgraph Dispositivos
        W[Navegador web]
        A[App Android<br/>Capacitor]
    end
    subgraph Cliente["Capa de presentación · cliente/"]
        R[React + React-Bootstrap]
    end
    subgraph Servidor["Capa de negocio · servidor/"]
        C[Rutas y controladores] --> S[Servicios<br/>reglas de negocio]
        S --> P[Repositorios<br/>SQL parametrizado]
    end
    subgraph Datos["Capa de datos · base-datos/"]
        B[(MySQL 8.4)]
        F[/Carpeta de adjuntos/]
    end
    W --> R
    A --> R
    R -- "JSON por HTTPS<br/>/api/v1" --> C
    P --> B
    S --> F
```

Reglas que no se negocian:

1. La interfaz nunca accede a la base de datos; solo conoce la API.
2. Las reglas de negocio viven en los servicios del servidor. La interfaz valida para ayudar, el servidor valida para proteger.
3. Solo los repositorios contienen SQL.
4. Un dato se llama igual en la tabla, en el JSON y en la pantalla (por ejemplo, `fecha_limite_solucion`).

---

## 7. Mapa de documentos

| Documento | Qué contiene | Lo consulta |
|---|---|---|
| [CLAUDE.md](CLAUDE.md) | Reglas innegociables para sesiones con asistente de IA | Todos |
| **docs/01-negocio** | | |
| [01-contexto-organizacional](docs/01-negocio/01-contexto-organizacional.md) | Empresa, áreas, fronteras del sistema, interesados y mapa de procesos | Todos |
| [02-elicitacion](docs/01-negocio/02-elicitacion.md) | Fuentes de requisitos, entrevistas, encuesta y hallazgos | Rol 1 |
| [03-metodologia](docs/01-negocio/03-metodologia.md) | Selección de Scrum, eventos, tablero y definiciones de listo y terminado | Todos |
| [04-propuesta-tecnica-economica](docs/01-negocio/04-propuesta-tecnica-economica.md) | Opciones cotizadas, costos en COP, términos y condiciones | Rol 1, cliente |
| [05-ficha-tecnica-licencias-proveedores](docs/01-negocio/05-ficha-tecnica-licencias-proveedores.md) | Ficha del producto, marco legal, licencias y comparativos | Rol 1, Rol 3 |
| **docs/02-requisitos** | | |
| [01-especificacion-requisitos](docs/02-requisitos/01-especificacion-requisitos.md) | Especificación estilo IEEE 830, RF, RNF y permisos | Todos |
| [02-historias-usuario](docs/02-requisitos/02-historias-usuario.md) | 25 historias priorizadas con criterios de aceptación | Todos |
| [03-reglas-negocio-y-flujos](docs/02-requisitos/03-reglas-negocio-y-flujos.md) | Reglas, estados del ticket, prioridad, SLA y diagramas de flujo | Rol 1, Rol 3 |
| [04-validacion-prototipos](docs/02-requisitos/04-validacion-prototipos.md) | Validación temprana de pantallas críticas | Rol 2 |
| **docs/03-diseno** | | |
| [01-casos-uso-y-actividades](docs/03-diseno/01-casos-uso-y-actividades.md) | Casos de uso, plantillas extendidas y diagramas de actividades | Rol 1, Rol 2 |
| [02-dominio-y-clases](docs/03-diseno/02-dominio-y-clases.md) | Modelo de dominio, clases de diseño, patrones y firmas de repositorios | Rol 1, Rol 3 |
| [03-arquitectura](docs/03-diseno/03-arquitectura.md) | Decisiones, capas, componentes, despliegue y ciclo de vida | Todos |
| [04-verificacion-diseno](docs/03-diseno/04-verificacion-diseno.md) | Listas de chequeo e informe de calidad del diseño | Rol 3 |
| **docs/04-base-datos** | | |
| [01-modelo-datos](docs/04-base-datos/01-modelo-datos.md) | Modelo conceptual, lógico, normalización y relacional | Rol 3 |
| [02-diccionario-datos](docs/04-base-datos/02-diccionario-datos.md) | Las 16 tablas, columna por columna | Todos |
| [03-seguridad-y-datos-semilla](docs/04-base-datos/03-seguridad-y-datos-semilla.md) | Políticas, privilegios y datos iniciales | Rol 3 |
| **docs/05-interfaz** | | |
| [01-identidad-y-usabilidad](docs/05-interfaz/01-identidad-y-usabilidad.md) | Marca, colores, tipografía, accesibilidad y diseño responsivo | Rol 2 |
| [02-navegacion](docs/05-interfaz/02-navegacion.md) | Mapas de navegación web y móvil | Rol 2 |
| [03-pantallas](docs/05-interfaz/03-pantallas.md) | Las 20 pantallas con bocetos y componentes | Rol 2 |
| **docs/06-api** | | |
| [01-convenciones-api](docs/06-api/01-convenciones-api.md) | Formatos, errores, autenticación, filtros y paginación | Rol 1, Rol 2 |
| [02-contratos-api](docs/06-api/02-contratos-api.md) | Los 50 puntos de acceso con ejemplos | Rol 1, Rol 2 |
| [03-pruebas-api-e-integracion](docs/06-api/03-pruebas-api-e-integracion.md) | Colecciones de Postman y secuencias entre capas | Rol 3 |
| **docs/07-ingenieria** | | |
| [01-entorno-y-estructura](docs/07-ingenieria/01-entorno-y-estructura.md) | Herramientas, árbol de carpetas y puesta en marcha | Todos |
| [02-estandar-codificacion](docs/07-ingenieria/02-estandar-codificacion.md) | Nombres, comentarios, errores y estilo | Todos |
| [03-git-y-github](docs/07-ingenieria/03-git-y-github.md) | Ramas, commits, solicitudes de integración y comandos | Todos |
| **docs/08-pruebas** | | |
| [01-plan-pruebas](docs/08-pruebas/01-plan-pruebas.md) | Estrategia, entornos, cronograma y riesgos | Rol 3 |
| [02-casos-prueba](docs/08-pruebas/02-casos-prueba.md) | Plantilla y 20 casos iniciales | Todos |
| **docs/09-operacion** | | |
| [01-infraestructura-y-despliegue](docs/09-operacion/01-infraestructura-y-despliegue.md) | Dimensionamiento, red y tres escenarios de despliegue | Rol 3 |
| [02-respaldo-y-continuidad](docs/09-operacion/02-respaldo-y-continuidad.md) | RPO, RTO, copias, restauración e incidentes | Rol 3 |
| [03-mantenimiento-y-soporte](docs/09-operacion/03-mantenimiento-y-soporte.md) | Plan ISO 14724, migración y acuerdos de soporte | Rol 3 |
| [04-cierre-y-capacitacion](docs/09-operacion/04-cierre-y-capacitacion.md) | Índices de manuales, guion de capacitación y actas | Todos |
| **docs/10-equipo** | | |
| [01-plan-trabajo](docs/10-equipo/01-plan-trabajo.md) | Reparto, cronograma, dependencias y riesgos | Todos |
| [rol-1-servidor](docs/10-equipo/rol-1-servidor.md) | Contexto para el Integrante 1 | Rol 1 |
| [rol-2-interfaz](docs/10-equipo/rol-2-interfaz.md) | Contexto para el Integrante 2 | Rol 2 |
| [rol-3-datos-calidad](docs/10-equipo/rol-3-datos-calidad.md) | Contexto para el Integrante 3 | Rol 3 |

---

## 8. Cifras de referencia

Estos valores se repiten en varios documentos. Si uno cambia, se cambia en todos.

| Dato | Valor |
|---|---|
| Usuarios activos no concurrentes | 250 |
| Concurrencia máxima de diseño | 25 usuarios |
| Personal de TI | 6 (1 coordinadora y 5 técnicos) |
| Activos por migrar | 420 |
| Tickets esperados al mes | 310 en promedio |
| Historias de usuario y puntos | 25 historias, 112 puntos |
| Tablas, puntos de acceso y pantallas | 16, 50 y 20 |
| Horario hábil de servicio | Lunes a viernes de 8:00 a 18:00, sin festivos |
| Desarrollo | 18 de enero al 14 de mayo de 2027 |
| Esfuerzo | 900 horas (300 por integrante) |
| Valor de la opción recomendada | $ 47.281.080 COP con IVA |
| Copias de seguridad | RPO de 24 horas y RTO de 4 horas |

---

## 9. Glosario del dominio

| Término | Significado en Setto |
|---|---|
| **Activo** | Equipo tecnológico de la empresa registrado en el inventario |
| **Adjunto** | Imagen o PDF que acompaña un ticket |
| **API REST** | Conjunto de direcciones por las que la interfaz pide y envía datos al servidor |
| **Artículo** | Guía corta de la base de conocimiento |
| **Baja** | Retiro definitivo de un activo. No se borra: conserva su historia |
| **Comentario interno** | Nota visible solo para técnicos y administradores |
| **En espera** | Estado que pausa el reloj del SLA porque falta algo externo al técnico |
| **Horas hábiles** | Horas dentro del horario de servicio, sin fines de semana ni festivos |
| **Impacto** | A cuántas personas afecta el problema |
| **Incidente** | Algo que funcionaba y dejó de funcionar |
| **MVP** | Primera versión completa y útil del producto |
| **Prioridad** | Orden de atención calculado con impacto y urgencia |
| **RPO y RTO** | Máxima pérdida de datos tolerada y máximo tiempo para recuperar el servicio |
| **Semáforo** | Indicador visual del tiempo restante del SLA |
| **SLA** | Acuerdo de tiempos máximos de primera respuesta y de solución |
| **Solicitud** | Petición de algo nuevo, como instalar un programa |
| **Ticket** | Registro único de un incidente o de una solicitud |
| **Urgencia** | Qué tanto impide trabajar el problema |

---

## 10. Guía de arranque para la fase de código

1. Cada integrante lee este archivo y su documento de rol en `docs/10-equipo/`.
2. El equipo instala las herramientas de [Entorno y estructura](docs/07-ingenieria/01-entorno-y-estructura.md).
3. El Integrante 1 crea el repositorio en GitHub con estos documentos, según [Git y GitHub](docs/07-ingenieria/03-git-y-github.md).
4. Se ejecuta la **iteración 0**: esqueleto de carpetas, configuración de calidad, conexión a MySQL y una pantalla que muestre la respuesta de `GET /api/v1/salud`.
5. Se inicia la iteración 1 con las historias HU-01 a HU-04.

**Primera instrucción sugerida para el asistente de IA:**

> Lee `README.md`, `CLAUDE.md` y `docs/10-equipo/01-plan-trabajo.md`. Ejecuta la iteración 0: crea la estructura de carpetas de `docs/07-ingenieria/01-entorno-y-estructura.md`, la configuración de calidad y el punto de acceso `GET /api/v1/salud` conectado a una pantalla mínima. No implementes todavía ninguna historia de usuario. Explica cada archivo en lenguaje sencillo.
