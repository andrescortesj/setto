# Infraestructura y despliegue

> Setto · Versión 1.0 · 24 de diciembre de 2026 · Responsable: Integrante 3

## 1. Perfil operativo

| Dato | Valor | Origen |
|---|---:|---|
| Usuarios activos no concurrentes | 250 | Empleados con cuenta |
| Usuarios simultáneos máximos | 25 | 10 % en la hora pico |
| Tickets al mes | 310 | Promedio histórico |
| Hora pico | 8:00 a 10:00 | Observación |
| Crecimiento de adjuntos | 235 MB al mes | 155 archivos de 1,5 MB |
| Tamaño previsto a 3 años | Menos de 10 GB | Base de datos y adjuntos |

## 2. Dimensionamiento

### 2.1 Servidor

| Recurso | Mínimo | Elegido | Uso previsto |
|---|---|---|---|
| Procesador | 1 vCPU | 2 vCPU | API y MySQL a la vez |
| Memoria | 2 GB | 4 GB | MySQL 1,5 GB, API 512 MB, Caddy 128 MB, sistema 800 MB y reserva |
| Disco | 40 GB SSD | 80 GB SSD | Sistema 10 GB, contenedores 5 GB, datos 10 GB, copias locales 10 GB y reserva |
| Red | 10 Mbps | 100 Mbps | Pico previsto menor a 5 Mbps |
| Sistema operativo | Ubuntu Server 24.04 LTS | Ubuntu Server 24.04 LTS | 64 bits, sin escritorio |

### 2.2 Equipos de los usuarios

| Dispositivo | Mínimo |
|---|---|
| Computador | 4 GB de memoria, pantalla de 1366 × 768 y navegador actualizado |
| Celular | Android 10, 3 GB de memoria y 100 MB libres |
| Conexión | 2 Mbps por usuario |

### 2.3 Lista de validación del servidor

| N.º | Verificación | Se cumple si |
|---:|---|---|
| 1 | Procesador | 2 vCPU o más, de 64 bits |
| 2 | Memoria | 4 GB o más |
| 3 | Disco | SSD con 60 GB libres o más |
| 4 | Sistema operativo | Ubuntu Server 24.04 LTS actualizado |
| 5 | Licencias | Todo el software usa licencia libre, sin Docker Desktop |
| 6 | Red | Responde desde las cuatro sedes en menos de 100 ms |
| 7 | Puertos | Solo 22, 80 y 443 responden desde internet |
| 8 | Hora | Zona `America/Bogota` y sincronización activa |
| 9 | Virtualización | Docker Engine ejecuta un contenedor de prueba |
| 10 | Persistencia | Los datos siguen después de reiniciar |

---

## 3. Red

### 3.1 Topología

```mermaid
flowchart LR
    subgraph Sedes
        B[Bogotá]
        M[Medellín]
        C[Cali]
        Q[Barranquilla]
    end
    MO[Celulares con datos móviles]
    I((Internet))
    subgraph S["Servidor virtual"]
        F[Cortafuegos] --> CD[Caddy]
        CD --> A[API]
        A --> D[(MySQL)]
    end
    B & M & C & Q & MO --> I --> F
```

### 3.2 Puertos y protocolos

| Puerto | Protocolo | Servicio | Accesible desde |
|---:|---|---|---|
| 443 | TCP, HTTPS | Web y API | Internet |
| 80 | TCP, HTTP | Redirección a HTTPS y certificado | Internet |
| 22 | TCP, SSH | Administración con llave | IP autorizadas |
| 3000 | TCP, HTTP | API | Red interna de Docker |
| 3306 | TCP | MySQL | Red interna de Docker |
| 53 | UDP y TCP | DNS, saliente | Servidor |
| 123 | UDP | NTP, saliente | Servidor |

**Familias de protocolos.** TCP confirma la entrega y se usa para web, administración y base de datos. UDP es más rápido y no confirma: se usa para nombres y hora.

**Medios.** En las sedes, cable UTP categoría 6 y Wi-Fi. Entre sedes e internet, fibra óptica del proveedor. En bodega, Wi-Fi y datos móviles.

**Estándares de referencia:** IEEE 802.3 (Ethernet), IEEE 802.11 (Wi-Fi), IETF (HTTP, TLS y DNS) y TIA/EIA-568 (cableado).

---

## 4. Estrategia de despliegue

| Escenario | Propósito | Dónde | Quién |
|---|---|---|---|
| 1. Entorno local | Construir y probar | Equipo de cada integrante | Todos |
| 2. Ensayo con contenedores y máquina virtual | Comprobar que funciona igual que en producción | VirtualBox en el equipo del Rol 3 | Rol 3 |
| 3. Producción | Uso real | Servidor virtual | Rol 3 con apoyo del Rol 1 |

### 4.1 Escenario 1: entorno local

Node.js y MySQL se instalan directamente en Windows, sin contenedores, para que el inicio sea sencillo. El paso a paso está en [Entorno y estructura](../07-ingenieria/01-entorno-y-estructura.md#6-puesta-en-marcha-de-un-equipo-nuevo).

**Se comprueba con:** interfaz en el puerto 5173, API en el 3000 y MySQL en el 3306.

### 4.2 Escenario 2: ensayo

Se practica en dos pasos, para entender la diferencia entre virtualizar y usar contenedores.

| Paso | Máquina virtual | Contenedores |
|---|---|---|
| Qué aísla | Un equipo completo con su sistema operativo | Un programa y sus archivos |
| Tamaño | Varios GB | Cientos de MB |
| Arranque | Minutos | Segundos |
| Uso en el proyecto | Simular el servidor de Ubuntu | Ejecutar Caddy, API y MySQL |

**Actividades**

1. Crear en VirtualBox una máquina con Ubuntu Server 24.04, 2 vCPU, 4 GB y 40 GB.
2. Actualizar el sistema, crear el usuario de administración y activar el cortafuegos.
3. Instalar Docker Engine y el complemento Compose.
4. Copiar la carpeta `infraestructura/` y crear el archivo `.env` de ensayo.
5. Construir las imágenes y encender los tres servicios.
6. Aplicar migraciones y semillas de demostración.
7. Agregar `ensayo.setto.local` al archivo de nombres del equipo.
8. Aceptar en el navegador el certificado interno de Caddy, válido solo para ensayo.
9. Ejecutar la colección de Postman y Playwright.

| Contenedor | Imagen base | Volumen | Se reinicia solo | Espera a |
|---|---|---|:---:|---|
| `web` | `caddy:2.11` con los archivos compilados | `caddy_datos` | Sí | `api` |
| `api` | `node:26-slim` | `adjuntos` | Sí | `bd` disponible |
| `bd` | `mysql:8.4` | `bd_datos` | Sí | — |

Reglas de los contenedores: la API se ejecuta con un usuario sin privilegios, las imágenes tienen versión fija, los secretos llegan por variables y ningún dato vive dentro del contenedor.

### 4.3 Escenario 3: producción

**Preparación**

| N.º | Actividad | Responsable |
|---:|---|---|
| 1 | Contratar servidor, almacenamiento y dominio a nombre de Altavela | Coordinadora de TI |
| 2 | Apuntar `setto.com.co` a la IP del servidor con un registro A | Rol 3 |
| 3 | Configurar acceso solo con llave SSH y sin ingreso directo de `root` | Rol 3 |
| 4 | Permitir en el cortafuegos solo 22, 80 y 443 | Rol 3 |
| 5 | Activar actualizaciones automáticas de seguridad | Rol 3 |
| 6 | Instalar Docker Engine con Compose | Rol 3 |
| 7 | Crear secretos nuevos, distintos de los de ensayo | Rol 3 |

**Publicación**

| N.º | Actividad | Criterio |
|---:|---|---|
| 1 | Etiquetar `v1.0.0` en `principal` | Comprobaciones en verde |
| 2 | Hacer copia previa, desde la segunda versión | Archivo comprobado |
| 3 | Construir imágenes en el servidor | Sin errores |
| 4 | Aplicar migraciones | Todas registradas |
| 5 | Cargar solo la semilla de configuración | Sin usuarios de demostración |
| 6 | Crear la cuenta de la administradora con contraseña temporal | Entra y la cambia |
| 7 | Encender los servicios | `GET /api/v1/salud` responde "disponible" |
| 8 | Ejecutar las pruebas posteriores | Lista de la sección 6 |
| 9 | Importar los activos | Lista de [migración](03-mantenimiento-y-soporte.md#5-migración-de-datos) |
| 10 | Instalar el APK en los celulares autorizados | Inicio de sesión correcto |

**Ventana prevista:** martes 11 de mayo de 2027, de 18:00 a 21:00. El lunes 10 es festivo.

**Marcha atrás.** Si la prueba posterior falla y no se corrige en 45 minutos, se vuelve a la etiqueta anterior. Si hubo migraciones, se restaura la copia previa. En la primera publicación, se conserva el canal actual de soporte hasta aprobar las pruebas.

**Aplicación Android.** Se compila con `VITE_URL_API` de producción, se firma con una llave del cliente y se distribuye por un enlace interno. La llave se guarda en dos lugares, porque sin ella no se pueden instalar actualizaciones sobre la versión anterior. En `AndroidManifest.xml` solo se declara acceso a internet.

---

## 5. Variables de producción

| Variable | Contenedor | Valor o criterio | ¿Es secreta? |
|---|---|---|:---:|
| `ENTORNO` | api | `produccion` | No |
| `PUERTO` | api | `3000` | No |
| `ORIGENES_PERMITIDOS` | api | `https://setto.com.co,https://localhost` | No |
| `BD_SERVIDOR` | api | `bd` | No |
| `BD_PUERTO` | api | `3306` | No |
| `BD_NOMBRE` | api y bd | `setto` | No |
| `BD_USUARIO` | api | `setto_app` | No |
| `BD_CONTRASENA` | api | 20 caracteres o más | Sí |
| `MYSQL_ROOT_PASSWORD` | bd | 24 caracteres o más | Sí |
| `JWT_SECRETO` | api | 48 caracteres o más | Sí |
| `JWT_DURACION` | api | `8h` | No |
| `RUTA_ADJUNTOS` | api | `/datos/adjuntos` | No |
| `DOMINIO_CORREO` | api | `altavela.com.co` | No |
| `TZ` | todos | `America/Bogota` | No |
| `DOMINIO_WEB` | web | `setto.com.co` | No |
| `VITE_URL_API` | Compilación de web | `https://setto.com.co/api/v1` | No |

Las contraseñas de `setto_migracion` y `setto_respaldo`, la clave pública de cifrado y las credenciales del almacenamiento externo se guardan aparte, en un archivo que solo lee el administrador del servidor.

---

## 6. Pruebas posteriores a la publicación

### 6.1 Dominio y seguridad

| N.º | Prueba | Esperado |
|---:|---|---|
| 1 | Abrir `http://setto.com.co` | Pasa a HTTPS |
| 2 | Revisar el certificado | Válido y a nombre del dominio |
| 3 | Consultar el dominio desde dos redes distintas | La misma IP |
| 4 | Intentar conexión a 3000 y 3306 desde fuera | Rechazada |
| 5 | Revisar cabeceras de seguridad | Presentes |

### 6.2 Navegadores y dispositivos

| Elemento | Chrome | Edge | Firefox | Chrome en Android | APK |
|---|:---:|:---:|:---:|:---:|:---:|
| Inicio de sesión | ☐ | ☐ | ☐ | ☐ | ☐ |
| Tipografía, colores e íconos | ☐ | ☐ | ☐ | ☐ | ☐ |
| Menú y navegación | ☐ | ☐ | ☐ | ☐ | ☐ |
| Crear un ticket de prueba con foto | ☐ | ☐ | ☐ | ☐ | ☐ |
| Recargar una dirección interna | ☐ | ☐ | ☐ | ☐ | — |
| Descargar un adjunto | ☐ | ☐ | ☐ | ☐ | ☐ |
| Escanear un QR | — | — | — | ☐ | — |

El ticket de prueba se titula `PRUEBA DE PUBLICACIÓN` y se cancela al terminar.

### 6.3 Qué se revisa en una aplicación web publicada

Funciones, formularios, enlaces, mensajes de error, permisos, tiempos de carga, aspecto en varios anchos, accesibilidad, consola del navegador sin errores y registros del servidor sin fallas.

## 7. Vigilancia

| Qué | Cómo | Alerta |
|---|---|---|
| Disponibilidad | Servicio externo gratuito que consulta `/api/v1/salud` cada 5 minutos | 2 fallas seguidas |
| Disco | Revisión semanal | Más de 75 % |
| Copias | Registro diario | Falta el archivo o pesa menos de la mitad del anterior |
| Errores 500 | Registro de la API | Más de 5 al día |
| Certificado | Caddy lo renueva | Menos de 15 días de vigencia |

Los registros se conservan 30 días, con rotación automática.

## 8. Quién administra

| Cuenta | Persona | Alcance |
|---|---|---|
| Panel del proveedor | Coordinadora de TI | Pago y encendido |
| SSH de administración | Rol 3 y coordinadora de TI | Servidor |
| Administrador de Setto | Coordinadora de TI | Aplicación |
| MySQL `root` | Rol 3 durante la garantía | Emergencias |

Cada persona usa su propia cuenta. Al terminar el soporte, se retiran los accesos de Nodo Tres y se cambian los secretos.
