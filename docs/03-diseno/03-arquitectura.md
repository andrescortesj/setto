# Arquitectura de software

> Setto · Versión 1.0 · 24 de diciembre de 2026

## 1. Resumen de la decisión

Setto es una **aplicación de tres capas en un solo repositorio**: interfaz React, API REST en Express y base de datos MySQL. El servidor es un **monolito modular**: un solo programa, organizado por capas y módulos.

| Pregunta | Respuesta |
|---|---|
| ¿Por qué no microservicios? | Con 250 usuarios y 3 personas solo agregarían despliegues, red y fallos por atender |
| ¿Por qué separar interfaz y API? | Permite dividir el trabajo por roles y usar la misma API en web y Android |
| ¿Por qué un solo repositorio? | Un cambio que toca contrato, servidor e interfaz se revisa junto, y hay un solo lugar que aprender |

## 2. Requisitos que definen la arquitectura

| Requisito | Cómo lo atiende el diseño |
|---|---|
| RNF-01 Rendimiento | Índices en columnas filtradas, paginación obligatoria y grupo de conexiones |
| RNF-04 Capacidad | Servidor sin estado: la sesión viaja en la credencial |
| RNF-07 Permisos | Intermediario de rol en cada ruta y filtro por dueño en los servicios |
| RNF-11 Compatibilidad | Interfaz responsiva única, empaquetada con Capacitor |
| RNF-12 Continuidad | Copia diaria y contenedores que se recrean en minutos |
| RNF-13 Mantenibilidad | Capas con una sola dirección de dependencia y pruebas por capa |
| RF-05 a RF-14 Ciclo del ticket | Tabla de transiciones y transacciones en el servicio |
| RF-16 Movimientos | Transacción que actualiza activo y movimiento a la vez |

## 3. Capas y responsabilidades

```mermaid
flowchart TB
    subgraph C["cliente/ · Presentación"]
        PG[Páginas] --> CO[Componentes]
        PG --> GA[Ganchos y contextos]
        GA --> SA[Servicios de API]
    end
    subgraph S["servidor/ · Negocio"]
        RU[Rutas] --> IN[Intermediarios]
        IN --> CT[Controladores]
        CT --> SV[Servicios]
        SV --> RE[Repositorios]
        TA[Tarea horaria] --> SV
    end
    subgraph D["base-datos/ · Datos"]
        MI[Migraciones] --> DB[(MySQL)]
        SE[Semillas] --> DB
    end
    SA -- "HTTP y JSON" --> RU
    RE -- "SQL parametrizado" --> DB
```

| Capa | Hace | Nunca hace |
|---|---|---|
| Páginas | Componen una pantalla y piden datos | Llamar a `fetch` directamente |
| Componentes | Muestran datos y avisan de acciones | Conocer direcciones de la API |
| Servicios de API | Hacen las peticiones y traducen errores | Guardar estado visual |
| Rutas | Unen dirección, permisos, validación y controlador | Contener lógica |
| Intermediarios | Verifican sesión, rol, datos y archivos | Consultar reglas de un módulo |
| Controladores | Leen la petición y arman la respuesta | Decidir reglas o escribir SQL |
| Servicios | Aplican reglas y coordinan transacciones | Conocer HTTP o SQL |
| Repositorios | Leen y escriben en la base de datos | Decidir permisos o reglas |
| Migraciones | Definen la estructura | Modificarse después de aplicadas |

La dependencia va siempre hacia abajo. Un repositorio jamás importa un servicio.

## 4. Vista de componentes

```mermaid
flowchart LR
    subgraph Navegador["Navegador o app Android"]
        UI[Interfaz React]
        AL[(Almacenamiento local<br/>credencial)]
        UI --- AL
    end
    subgraph API["API Express"]
        AU[Autenticación]
        US[Usuarios]
        TK[Tickets]
        AC[Activos]
        AR[Artículos]
        CA[Catálogos]
        NO[Notificaciones]
        RP[Reportes]
        SL[SLA]
        TH[Tarea horaria]
    end
    DB[(MySQL)]
    AD[/Adjuntos/]
    UI -- "/api/v1" --> AU & US & TK & AC & AR & CA & NO & RP
    TK --> SL
    TK --> NO
    TK --> AC
    TH --> TK
    AU --> NO
    RP --> SL
    AU & US & TK & AC & AR & CA & NO & RP --> DB
    TK --> AD
```

| Componente | Ofrece | Necesita |
|---|---|---|
| Autenticación | Registro, sesión y perfil | Notificaciones, tabla de usuarios |
| Tickets | Ciclo de vida completo | SLA, Notificaciones, Activos, carpeta de adjuntos |
| SLA | Prioridad, fechas y semáforo | Nada. Recibe festivos y fechas |
| Tarea horaria | Cierre automático | Tickets |
| Reportes | Indicadores y CSV | SLA y consultas agregadas |

## 5. Vista de despliegue

```mermaid
flowchart TB
    subgraph Usuarios
        PC["Computador<br/>Chrome, Edge o Firefox"]
        CEL["Celular Android 10 o superior<br/>APK o navegador"]
    end
    subgraph VPS["Servidor virtual · Ubuntu Server 24.04 LTS · 2 vCPU · 4 GB · 80 GB SSD"]
        subgraph DC["Docker Compose · red interna"]
            CD["Contenedor web<br/>Caddy 2.11<br/>archivos de React"]
            NO["Contenedor api<br/>Node.js 26<br/>puerto 3000"]
            MY["Contenedor bd<br/>MySQL 8.4<br/>puerto 3306"]
        end
        V1[/Volumen bd_datos/]
        V2[/Volumen adjuntos/]
        V3[/Volumen caddy_datos/]
    end
    RES[/"Almacenamiento externo<br/>copias cifradas"/]
    PC -- "HTTPS 443" --> CD
    CEL -- "HTTPS 443" --> CD
    CD -- "HTTP 3000<br/>solo /api" --> NO
    NO -- "TCP 3306" --> MY
    MY --- V1
    NO --- V2
    CD --- V3
    V1 & V2 -- "copia diaria 23:00" --> RES
```

Solo los puertos 80, 443 y el de administración SSH quedan abiertos. La base de datos y la API no son accesibles desde internet.

## 6. Decisiones de tecnología

### 6.1 Una opción por capa

| Capa | Elegida | Alternativas evaluadas | Razón decisiva |
|---|---|---|---|
| Interfaz | **React 19 con Vite 8** | Vue, Angular, HTML sin marco | Divide la pantalla en piezas repartibles y es el marco con más ejemplos. Angular está orientado a TypeScript |
| Estilos | **React-Bootstrap 2 con Bootstrap 5** | Tailwind CSS, Foundation | Trae tablas, ventanas, menús y formularios terminados. Con Tailwind habría que construirlos |
| Estado global | **Context de React** | Redux, Zustand | Solo se comparte la sesión y los avisos |
| API | **Express 5** | Fastify, NestJS | Conceptos mínimos: ruta y función. Express 5 atrapa errores de funciones asíncronas. NestJS está orientado a TypeScript |
| Base de datos | **MySQL 8.4 LTS** | MongoDB, PostgreSQL | Tickets, usuarios y activos están relacionados y exigen integridad. MySQL Workbench facilita el aprendizaje |
| Acceso a datos | **mysql2 con SQL propio** | Prisma, Sequelize | Un ORM es otra herramienta por aprender y oculta el SQL que se quiere dominar |
| Móvil | **Capacitor 9 sobre la misma web** | React Native con Expo, PWA, app nativa | Un solo código. React Native obligaría a construir y mantener otra interfaz completa. La PWA no produce un APK entregable |
| Pruebas | **Vitest, Postman y Playwright** | Jest, Cypress, Selenium | Vitest comparte la configuración de Vite. Playwright prueba varios navegadores sin costo |
| Servidor web | **Caddy 2** | Nginx, Apache | Obtiene y renueva el certificado HTTPS sin pasos adicionales |

### 6.2 Librerías complementarias

| Librería | Versión | Capa | Para qué |
|---|---|---|---|
| `react-router` | 8.5 | Cliente | Navegación |
| `bootstrap-icons` | 1.13 | Cliente | Íconos |
| `@fontsource/inter` | 5.3 | Cliente | Tipografía incluida, sin depender de internet |
| `qrcode.react` | 4.2 | Cliente | Dibujar el código QR |
| `zod` | 4.6 | Servidor | Validar datos de entrada |
| `jsonwebtoken` | 9.0 | Servidor | Emitir y verificar la credencial de sesión |
| `bcryptjs` | 3.0 | Servidor | Resumen de contraseñas, sin compilación en Windows |
| `multer` | 2.5 | Servidor | Recibir archivos |
| `helmet` | 9.0 | Servidor | Cabeceras de seguridad |
| `cors` | 2.8 | Servidor | Permitir solo los orígenes conocidos |
| `express-rate-limit` | 8.7 | Servidor | Limitar intentos repetidos |
| `supertest` | 7.3 | Pruebas | Probar la API sin navegador |
| `@testing-library/react` | 16.3 | Pruebas | Probar componentes |
| `concurrently` | 10.1 | Desarrollo | Encender cliente y servidor con una sola orden |

No se agregan librerías para gráficos, fechas, variables de entorno ni reinicio automático. Las barras de React-Bootstrap, `Intl`, `node --env-file` y `node --watch` cubren esas necesidades.

### 6.3 Estrategia móvil

1. Cada pantalla se diseña primero para 360 píxeles y luego se amplía.
2. La web funciona completa en el navegador del celular.
3. Al final, Capacitor envuelve la misma carpeta compilada y genera el APK.
4. La carpeta `cliente/android/` la genera la herramienta. Contiene archivos en Java y XML que **nadie edita ni necesita leer**, salvo el nombre, el ícono y los permisos documentados.
5. El QR se lee con la cámara del teléfono, que abre la dirección web del activo.

## 7. Seguridad

| Riesgo | Medida |
|---|---|
| Robo de contraseñas | bcrypt con costo 10, HTTPS y bloqueo por intentos |
| Acceso a datos ajenos | Rol verificado en la ruta y dueño verificado en el servicio |
| Inyección SQL | Parámetros `?` en todas las consultas. Los nombres de columna para ordenar salen de una lista fija |
| Código malicioso en textos | React escapa el contenido. No se usa `dangerouslySetInnerHTML`. Política de contenido con `helmet` y Caddy |
| Archivos peligrosos | Tipo comprobado por contenido, nombre generado, carpeta no pública y descarga con permiso |
| Credencial robada | Dura 8 horas y se invalida con `version_sesion` |
| Peticiones masivas | Límite de 100 por minuto en general y de 30 en ingreso y registro |
| Secretos expuestos | Variables de entorno fuera del repositorio |
| Fórmulas en CSV | Se antepone un apóstrofo a textos que empiezan por `=`, `+`, `-` o `@` |

**Credencial de sesión.** Es un JWT enviado en la cabecera `Authorization`. Contiene `id_usuario`, `rol` y `version_sesion`. En cada petición el servidor confirma que la cuenta sigue activa y que la versión coincide. Se guarda en el almacenamiento local, porque así funciona igual en el navegador y en la app Android. El riesgo de lectura por código malicioso se reduce con las medidas de la tabla.

**Límite por oficina.** Varias personas de una sede comparten la misma dirección IP. Por eso el límite general se cuenta por usuario cuando hay sesión, y por IP solo cuando no la hay.

## 8. Fechas y zona horaria

- Todo se guarda y se calcula en hora de Colombia (`America/Bogota`, UTC−5, sin horario de verano).
- La conexión a MySQL usa la zona `-05:00` y los contenedores la variable `TZ=America/Bogota`.
- La API entrega fechas en ISO 8601 con desfase, por ejemplo `2027-02-01T09:15:00-05:00`.
- La pantalla las muestra como `1 feb 2027, 9:15 a. m.`.

## 9. Ciclo de vida del software

```mermaid
flowchart LR
    A[1. Requisitos] --> B[2. Análisis] --> C[3. Diseño] --> D[4. Construcción] --> E[5. Pruebas] --> F[6. Despliegue] --> G[7. Operación y mantenimiento]
    G -- "Cambios aprobados" --> A
    D -- "Cada dos semanas" --> E
    E -- "Correcciones" --> D
    G --> H[8. Retiro]
```

| Etapa | Actividades | Resultado | Fechas |
|---|---|---|---|
| Requisitos | Entrevistas, encuesta y especificación | Requisitos aprobados | 23 de noviembre al 14 de diciembre de 2026 |
| Análisis | Casos de uso, reglas y dominio | Modelo aprobado | 7 al 18 de diciembre de 2026 |
| Diseño | Arquitectura, datos, API y pantallas | Estos documentos | 14 al 24 de diciembre de 2026 |
| Construcción | Iteraciones 0 a 6 | Producto funcional | 18 de enero al 30 de abril de 2027 |
| Pruebas | Continuas y cierre en la iteración 7 | Informe de pruebas | Hasta el 7 de mayo de 2027 |
| Despliegue | Migración, publicación y capacitación | Producto en producción | 3 al 14 de mayo de 2027 |
| Mantenimiento | Garantía y soporte | Versiones corregidas | Desde el 15 de mayo de 2027 |
| Retiro | Exportar datos y apagar | Acta de retiro | Cuando se reemplace |

## 10. Elementos primordiales del diseño

1. **Contratos escritos** entre capas, que permiten trabajar en paralelo.
2. **Reglas en un solo lugar**, probadas sin navegador ni base de datos.
3. **Transacciones** en toda acción que toca más de una tabla.
4. **Historial** que nunca se modifica.
5. **Simplicidad verificable:** cualquier integrante puede seguir una petición desde el botón hasta la tabla leyendo siete archivos.
