# Entorno de desarrollo y estructura del proyecto

> Setto · Versión 1.0 · 24 de diciembre de 2026

## 1. Herramientas

| Herramienta | Versión | Para qué | Roles |
|---|---|---|---|
| Windows | 10 u 11 | Sistema operativo del equipo | Todos |
| Node.js con npm | 26 LTS y 11 | Ejecutar JavaScript e instalar librerías | Todos |
| Git | 2.56 o superior | Control de versiones | Todos |
| Visual Studio Code | Vigente | Editor | Todos |
| MySQL Community Server | 8.4 LTS | Base de datos local | Todos |
| MySQL Workbench | 8.0, última disponible | Ver tablas y ejecutar consultas | Todos, sobre todo Rol 3 |
| Postman | Vigente | Probar la API | Rol 1 y Rol 3 |
| Google Chrome y Firefox | Vigentes | Ver y revisar la interfaz | Todos |
| Figma, plan gratuito | Vigente | Prototipos navegables | Rol 2 |
| Docker Desktop | Vigente | Ensayo con contenedores | Rol 3 |
| VirtualBox | 7 o superior | Máquina virtual de ensayo | Rol 3 |
| Android Studio | 2026.1.4 o superior | Generar el APK con Capacitor 9 | Rol 2 |

**Equipo mínimo:** procesador de 4 núcleos, 8 GB de memoria y 20 GB libres. Para Docker, VirtualBox o Android Studio se recomiendan 16 GB. Los roles 2 y 3 usan esas herramientas en iteraciones distintas y no las necesitan a diario.

MySQL Workbench puede advertir que no conoce por completo la versión 8.4. Para diseñar, consultar y ejecutar archivos funciona sin problema.

### 1.1 Extensiones de Visual Studio Code

| Extensión | Para qué |
|---|---|
| ESLint | Marca errores mientras se escribe |
| Prettier | Da formato al guardar |
| GitLens | Muestra quién cambió cada línea |
| Markdown Preview Mermaid Support | Ver los diagramas de estos documentos |
| Spanish - Code Spell Checker | Ortografía en español |
| SQLTools con controlador MySQL | Consultas sin salir del editor |

### 1.2 Configuración acordada del editor

| Ajuste | Valor |
|---|---|
| Formatear al guardar | Sí, con Prettier |
| Tamaño de sangría | 2 espacios |
| Codificación | UTF-8 sin marca BOM |
| Fin de línea | LF |
| Línea en blanco al final | Sí |

---

## 2. Árbol de carpetas

Un solo repositorio con espacios de trabajo de npm. Una sola orden de instalación prepara todo.

```
setto/
├── README.md                     Documento maestro
├── CLAUDE.md                     Reglas para el asistente de IA
├── package.json                  Espacios de trabajo y órdenes comunes
├── package-lock.json             Versiones exactas instaladas
├── eslint.config.js              Reglas de calidad
├── .prettierrc.json              Reglas de formato
├── .prettierignore               Archivos que Prettier no toca
├── .gitignore                    Lo que no se guarda en Git
├── .gitattributes                Fin de línea uniforme
├── .github/
│   ├── workflows/calidad.yml     Integración continua
│   └── pull_request_template.md  Plantilla de solicitud de integración
├── docs/                         Esta documentación
│
├── cliente/                      ROL 2 · Presentación
│   ├── package.json
│   ├── index.html
│   ├── vite.config.js
│   ├── capacitor.config.json     Configuración de la app Android
│   ├── .env.ejemplo
│   ├── public/                   Íconos y logo
│   ├── android/                  Generada por Capacitor, no se edita
│   └── src/
│       ├── main.jsx              Punto de entrada
│       ├── Aplicacion.jsx        Proveedores y rutas
│       ├── rutas/                Direcciones y protección por rol
│       ├── paginas/              Una carpeta por módulo, una página por pantalla
│       │   ├── acceso/
│       │   ├── inicio/
│       │   ├── tickets/
│       │   ├── activos/
│       │   ├── articulos/
│       │   ├── reportes/
│       │   ├── administracion/
│       │   ├── personal/
│       │   └── sistema/
│       ├── componentes/
│       │   ├── comunes/          Reutilizables en todo el sistema
│       │   ├── tickets/
│       │   └── activos/
│       ├── contextos/            Sesión y mensajes
│       ├── ganchos/              Lógica reutilizable de React
│       ├── servicios/            Llamadas a la API, un archivo por módulo
│       ├── datos-simulados/      Respuestas de ejemplo para avanzar sin API
│       ├── utilidades/           Formato de fechas, dinero y textos
│       └── estilos/              tema.css y ajustes
│
├── servidor/                     ROL 1 · Negocio
│   ├── package.json
│   ├── vitest.config.js          Dónde están las pruebas
│   ├── .env.ejemplo
│   └── src/
│       ├── servidor.js           Enciende la API
│       ├── aplicacion.js         Une intermediarios y rutas
│       ├── composicion.js        Crea repositorios, servicios y controladores
│       ├── configuracion/        Variables de entorno y conexión a MySQL
│       ├── rutas/                Dirección, permiso, validación y controlador
│       ├── intermediarios/       Sesión, rol, validación, archivos y errores
│       ├── validaciones/         Esquemas de Zod por módulo
│       ├── controladores/        Petición y respuesta
│       ├── servicios/            Reglas de negocio
│       ├── repositorios/         ROL 3 · Consultas SQL
│       ├── tareas/               Cierre automático
│       ├── errores/              Clases de error
│       └── utilidades/           Funciones de apoyo
│
├── base-datos/                   ROL 3 · Datos
│   ├── package.json
│   ├── ejecutar-migraciones.js
│   ├── cargar-semillas.js
│   ├── importar-activos.js       Migración inicial desde CSV
│   ├── migraciones/              001-catalogos.sql, 002-usuarios.sql…
│   ├── semillas/                 configuracion/ y demostracion/
│   └── modelo/                   Archivo de MySQL Workbench
│
├── pruebas/                      ROL 3 · Calidad
│   ├── package.json
│   ├── e2e/                      Recorridos con Playwright
│   ├── postman/                  Colección y entornos
│   ├── rendimiento/              Mediciones con autocannon
│   └── evidencias/               Resultados fechados
│
└── infraestructura/              ROL 3 · Operación
    ├── compose.yml               Contenedores
    ├── web/                      Dockerfile y Caddyfile
    ├── api/                      Dockerfile
    ├── .env.ejemplo
    └── respaldo/                 Copia y restauración
```

`adjuntos/` se crea dentro de `servidor/` al ejecutar en desarrollo y está excluida de Git.

### 2.1 Dónde va cada cosa

| Pregunta | Carpeta |
|---|---|
| ¿Se ve en pantalla? | `cliente/src/paginas` o `componentes` |
| ¿Es una decisión del negocio? | `servidor/src/servicios` |
| ¿Es una consulta? | `servidor/src/repositorios` |
| ¿Cambia una tabla? | `base-datos/migraciones` |
| ¿Es una regla de formato de un dato? | `servidor/src/validaciones` |
| ¿Se usa en dos o más módulos? | `utilidades` o `componentes/comunes` |

### 2.2 Archivos de un módulo completo

Ejemplo con artículos:

| Orden | Archivo | Rol |
|---:|---|---|
| 1 | `base-datos/migraciones/005-articulos-y-avisos.sql` | 3 |
| 2 | `servidor/src/repositorios/articulos.repositorio.js` | 3 |
| 3 | `servidor/src/servicios/articulos.servicio.js` | 1 |
| 4 | `servidor/src/validaciones/articulos.validacion.js` | 1 |
| 5 | `servidor/src/controladores/articulos.controlador.js` | 1 |
| 6 | `servidor/src/rutas/articulos.rutas.js` | 1 |
| 7 | `cliente/src/servicios/articulos.api.js` | 2 |
| 8 | `cliente/src/paginas/articulos/ListaArticulos.jsx` | 2 |

Cada archivo de prueba vive junto al que prueba y termina en `.prueba.js` o `.prueba.jsx`.

---

## 3. Variables de entorno

### 3.1 `servidor/.env`

| Variable | Ejemplo en desarrollo | Descripción |
|---|---|---|
| `ENTORNO` | `desarrollo` | `desarrollo`, `prueba` o `produccion` |
| `PUERTO` | `3000` | Puerto de la API |
| `ORIGENES_PERMITIDOS` | `http://localhost:5173` | Separados por coma |
| `BD_SERVIDOR` | `localhost` | Dirección de MySQL |
| `BD_PUERTO` | `3306` | Puerto de MySQL |
| `BD_NOMBRE` | `setto` | Base de datos |
| `BD_USUARIO` | `setto_app` | Cuenta de la API |
| `BD_CONTRASENA` | Propia de cada equipo | Contraseña |
| `JWT_SECRETO` | Propio de cada entorno | Mínimo 48 caracteres |
| `JWT_DURACION` | `8h` | Duración de la sesión |
| `RUTA_ADJUNTOS` | `./adjuntos` | Carpeta de archivos |
| `DOMINIO_CORREO` | `altavela.com.co` | Dominio aceptado |
| `TZ` | `America/Bogota` | Zona horaria |

### 3.2 `base-datos/.env`

`BD_SERVIDOR`, `BD_PUERTO`, `BD_NOMBRE`, `BD_USUARIO` (`setto_migracion`), `BD_CONTRASENA` y `CONTRASENA_DEMO`.

### 3.3 `cliente/.env`

| Variable | Ejemplo | Descripción |
|---|---|---|
| `VITE_URL_API` | `http://localhost:3000/api/v1` | Vite exige el prefijo `VITE_` |

Todo lo que empieza por `VITE_` queda visible en el navegador. Nunca se escribe ahí un secreto.

---

## 4. Órdenes del proyecto

Se definen en el `package.json` de la raíz durante la iteración 0.

| Orden | Qué hace |
|---|---|
| `npm install` | Instala las librerías de todos los espacios |
| `npm run desarrollo` | Enciende cliente y servidor |
| `npm run bd:migrar` | Aplica migraciones pendientes |
| `npm run bd:semillas` | Carga configuración y demostración |
| `npm run bd:reiniciar` | Borra y crea la base local. Se niega a ejecutarse si `ENTORNO` es `produccion` |
| `npm test` | Pruebas unitarias y de integración |
| `npm run test:e2e` | Recorridos con Playwright |
| `npm run revisar` | ESLint y comprobación de formato |
| `npm run formatear` | Aplica Prettier |
| `npm run compilar` | Genera la versión de producción del cliente |
| `npm run android` | Compila y copia el cliente al proyecto Android |

## 5. Puertos locales

| Servicio | Puerto |
|---|---:|
| Interfaz (Vite) | 5173 |
| API (Express) | 3000 |
| MySQL | 3306 |

## 6. Puesta en marcha de un equipo nuevo

1. Instalar Node.js, Git, Visual Studio Code, MySQL Server y Workbench.
2. Clonar el repositorio y abrirlo en el editor.
3. Instalar las extensiones recomendadas.
4. Crear en MySQL la base `setto` y las cuentas de aplicación y migración.
5. Copiar cada `.env.ejemplo` como `.env` y completar los valores.
6. Ejecutar `npm install`, `npm run bd:migrar` y `npm run bd:semillas`.
7. Ejecutar `npm run desarrollo`.
8. Abrir `http://localhost:5173` e iniciar sesión con un usuario de demostración.

**Está bien configurado si** `http://localhost:3000/api/v1/salud` responde "disponible", `npm test` pasa y `npm run revisar` no muestra errores. Tiempo estimado para una persona: entre 60 y 90 minutos.

### 6.1 Problemas frecuentes

| Síntoma | Causa probable | Solución |
|---|---|---|
| `EADDRINUSE` | El puerto está ocupado | Cerrar la otra terminal o cambiar `PUERTO` |
| `ER_ACCESS_DENIED_ERROR` | Usuario o contraseña de MySQL | Revisar `.env` |
| `ECONNREFUSED 3306` | MySQL está apagado | Iniciar el servicio en Windows |
| `PUBLIC_KEY_RETRIEVAL_NOT_ALLOWED` | MySQL está en otro equipo y la conexión no va cifrada. Solo se permite en `localhost` | Configurar una conexión cifrada (TLS). No desactivar la protección |
| Error de CORS en el navegador | Origen no permitido | Revisar `ORIGENES_PERMITIDOS` |
| Cambios en `.env` sin efecto | El proceso sigue con valores anteriores | Reiniciar |
| PowerShell bloquea `npm` | Política de ejecución | Usar la terminal Git Bash o Símbolo del sistema |

## 7. Ambientes

| Ambiente | Dónde | Datos | Quién lo usa |
|---|---|---|---|
| **Desarrollo** | Equipo de cada integrante | Demostración | Todos |
| **Prueba automática** | GitHub Actions | Base temporal | Automático |
| **Ensayo** | Máquina virtual con Docker | Demostración y volumen | Rol 3 y cliente |
| **Producción** | Servidor virtual | Reales | Altavela |
