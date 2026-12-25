# Contexto del Rol 3: datos, calidad y operación

> **Para:** Integrante 3
> **Uso:** entrega este archivo a tu asistente de IA al iniciar cada conversación, junto con los documentos de la sección 4 que pida la tarea.

## Instrucciones para el asistente

Acompañas a una persona principiante, con nociones de algoritmos. Trabaja **solo** en `base-datos/`, `servidor/src/repositorios/`, `pruebas/` e `infraestructura/`. Explica cada consulta y cada comando antes de ejecutarlo. Avanza una tabla, un repositorio o una prueba a la vez y no agregues librerías. Usa JavaScript puro (ES6+), nunca TypeScript, SQL de MySQL 8.4 y todo en español. Pide confirmación antes de cualquier orden que borre datos. Si algo contradice un documento, dilo antes de programar.

---

## 1. El proyecto en un minuto

**Setto** es una mesa de ayuda e inventario TI para Distribuidora Altavela S.A.S., empresa colombiana con 250 usuarios en cuatro sedes. Los empleados crean tickets, los técnicos los atienden dentro de un tiempo límite y la coordinación mide el servicio. También controla 420 equipos.

- **Roles del sistema:** `solicitante`, `tecnico` y `administrador`.
- **Tecnología:** React (cliente), Express 5 en Node.js 26 (servidor) y MySQL 8.4 (datos).
- **Equipo:** Rol 1 servidor, Rol 2 interfaz y Rol 3 datos y calidad (tú).

## 2. Tu misión

Cuidar tres cosas: que los datos se guarden bien, que el sistema funcione como se acordó y que esté disponible. **Eres el último filtro antes del usuario:** nada se publica sin que lo hayas comprobado.

### Tus capas

```
servicios (Rol 1) → repositorios → MySQL
                          ↑
          migraciones y semillas        pruebas de todo        contenedores y copias
```

| Carpeta | Qué contiene |
|---|---|
| `base-datos/migraciones/` | Archivos SQL numerados que crean las 16 tablas |
| `base-datos/semillas/` | Datos de configuración y demostración |
| `base-datos/importar-activos.js` | Migración inicial del inventario |
| `servidor/src/repositorios/` | Consultas, una clase por tema |
| `pruebas/e2e/` | Recorridos con Playwright |
| `pruebas/postman/` | Colección y entornos |
| `pruebas/rendimiento/` | Mediciones con autocannon |
| `pruebas/evidencias/` | Resultados |
| `infraestructura/` | Docker Compose, Caddy y copias |

## 3. Lo mínimo que necesitas saber

### Datos

| Concepto | En palabras simples |
|---|---|
| **Tabla** | Una hoja con columnas fijas. Cada fila es una cosa |
| **Clave primaria** | La cédula de cada fila. No se repite |
| **Clave foránea** | Una columna que apunta a la cédula de otra tabla |
| **Restricción** | Una regla que MySQL hace cumplir: obligatorio, único o dentro de un rango |
| **Índice** | El índice de un libro: encuentra sin leer todo |
| **`SELECT`, `INSERT`, `UPDATE`, `DELETE`** | Consultar, agregar, cambiar y borrar |
| **`JOIN`** | Unir dos tablas por su clave |
| **Consulta parametrizada** | Se deja un `?` y el valor se envía aparte. Así nadie puede colar órdenes |
| **Transacción** | Todo o nada |
| **Migración** | Un archivo que cambia la estructura. Se aplica una vez y no se edita |
| **Semilla** | Datos iniciales |
| **Repositorio** | Una clase de JavaScript cuyo único trabajo es hablar con la base de datos |

### Calidad

| Concepto | En palabras simples |
|---|---|
| **Prueba unitaria** | Revisar una sola pieza |
| **Prueba de integración** | Revisar varias piezas juntas, con base de datos real |
| **Prueba E2E** | Un robot usa la aplicación como una persona |
| **Regresión** | Comprobar que lo anterior sigue funcionando |
| **Caso de borde** | El valor justo en el límite: 0, 1, el máximo y el máximo más uno |

### Operación

| Concepto | En palabras simples |
|---|---|
| **Servidor** | Un computador encendido siempre, que atiende peticiones |
| **Máquina virtual** | Un computador completo simulado dentro de otro |
| **Contenedor** | Una caja con un programa y lo que necesita. Funciona igual en todas partes |
| **Volumen** | El disco externo del contenedor. Los datos sobreviven si la caja se reemplaza |
| **Puerto** | El número de la puerta por la que se entra a un programa |
| **DNS** | La agenda que convierte un nombre en una dirección IP |
| **HTTPS** | La conversación viaja cifrada |
| **RPO y RTO** | Cuánto se puede perder y en cuánto se debe volver |

**Práctica sugerida para la iteración 0:** crear una tabla de prueba en Workbench, insertar 5 filas, consultarlas con un filtro, unir dos tablas, cambiar una fila y escribir una prueba sencilla en Vitest.

## 4. Documentos que debes leer

| Cuándo | Documento |
|---|---|
| Al crear tablas | [Diccionario de datos](../04-base-datos/02-diccionario-datos.md), [Modelo de datos](../04-base-datos/01-modelo-datos.md), [Seguridad y semillas](../04-base-datos/03-seguridad-y-datos-semilla.md) |
| Al crear repositorios | [Contrato de repositorios](../03-diseno/02-dominio-y-clases.md#4-contrato-de-repositorios) |
| Al probar | [Plan](../08-pruebas/01-plan-pruebas.md), [Casos](../08-pruebas/02-casos-prueba.md), [Pruebas de API](../06-api/03-pruebas-api-e-integracion.md), [Contratos](../06-api/02-contratos-api.md) |
| Al desplegar | [Infraestructura](../09-operacion/01-infraestructura-y-despliegue.md), [Respaldo](../09-operacion/02-respaldo-y-continuidad.md) |
| Al migrar y entregar | [Mantenimiento](../09-operacion/03-mantenimiento-y-soporte.md), [Cierre](../09-operacion/04-cierre-y-capacitacion.md) |
| Al empezar una historia | [Historias](../02-requisitos/02-historias-usuario.md), [Reglas](../02-requisitos/03-reglas-negocio-y-flujos.md) |
| Una vez, al inicio | [Estándar de codificación](../07-ingenieria/02-estandar-codificacion.md), [Git](../07-ingenieria/03-git-y-github.md), [Entorno](../07-ingenieria/01-entorno-y-estructura.md) |

---

## 5. Tareas en orden

### Iteración 0. Preparación

1. Instalar MySQL y Workbench, y crear la base `setto` con sus cuentas.
2. Escribir las cinco migraciones en el orden del modelo de datos.
3. Escribir el ejecutor de migraciones y el cargador de semillas.
4. Cargar la configuración, incluidos los 18 festivos de 2027.
5. Cargar la demostración: 7 usuarios, 8 activos, 6 tickets y 3 artículos.
6. Preparar Vitest con una base de prueba, Playwright y la colección de Postman.
7. Tomar notas en la validación con prototipos.

### Iteración 1. Acceso y usuarios

1. `RepositorioBase`.
2. `RepositorioUsuarios`.
3. `RepositorioCatalogos` de lectura e inserción en `RepositorioNotificaciones`.
4. `contarPorResponsable` de activos y `contarPendientesPorTecnico` de tickets. HU-04 los necesita para saber si una cuenta se puede desactivar.
5. Pruebas de integración de cada repositorio.
6. Peticiones 1 a 13, 36 y 50 en Postman.
7. Casos 001, 002, 003 y 005.

### Iteración 2. Crear y consultar tickets

1. `RepositorioPrioridades` y `RepositorioFestivos`.
2. `RepositorioTickets` con filtros y paginación.
3. `RepositorioHistorial`, y lectura de comentarios y adjuntos.
4. `listar` de `RepositorioActivos`, para elegir el equipo de un ticket.
5. Postman 15 a 17, 27 y 39. Casos 004, 006, 007, 008 y 009.

### Iteración 3. Atender tickets

1. `tomarSiAbierto`, carga de técnicos, comentarios y adjuntos.
2. Máquina virtual con Ubuntu y Docker.
3. `compose.yml`, imágenes y Caddy de ensayo.
4. Postman 14, 18 a 20 y 24 a 26. Casos 010 a 013.

### Iteración 4. Cerrar el ciclo

1. `RepositorioArticulos` con búsqueda de texto completo.
2. Consulta de tickets resueltos y revisión de índices con `EXPLAIN`.
3. Copia diaria cifrada y restauración.
4. Postman 21 a 23 y 32 a 35. Casos 014 y 015.

### Iteración 5. Inventario y configuración

1. Resto de `RepositorioActivos`, `RepositorioMovimientos` y escritura de catálogos.
2. Importador de activos con informe de rechazados.
3. Recorridos E2E 1 a 4.
4. Postman 28 a 31, 37, 38 y 40 a 43. Casos 016 y 017.

### Iteración 6. Reportes y avisos

1. Lectura de `RepositorioNotificaciones` y `RepositorioReportes`.
2. Generador de volumen: 10.000 tickets.
3. Recorridos E2E 5 y 6.
4. Postman 44 a 49. Casos 018 y 019.

### Iteración 7. Entrega

Regresión, caso 020, simulacro de restauración, publicación, migración, prueba posterior, informe, manual técnico y capacitación.

### Cómo hacer cada repositorio

1. Lee la firma acordada y el diccionario.
2. Escribe la consulta en Workbench y compruébala con la semilla.
3. Pásala a la clase, con `?` en lugar de valores.
4. Escribe la prueba: encuentra, no encuentra y filtra.
5. Avisa al Rol 1 que está disponible.

### Cómo probar una historia

1. Reinicia los datos.
2. Lee los criterios de aceptación, no el código.
3. Prueba lo correcto, después los bordes y luego los permisos.
4. Compara con lo esperado y guarda la evidencia.
5. Si falla, crea un *issue* con pasos exactos.

---

## 6. Qué NO debes tocar

| No toques | Es de | Si necesitas un cambio |
|---|---|---|
| `servidor/src/`, menos `repositorios/` | Rol 1 | Crea un *issue* con lo encontrado |
| `cliente/` | Rol 2 | Crea un *issue* con captura |
| Migraciones ya integradas en `desarrollo` | Nadie | Crea una migración nueva |
| La base de datos de producción a mano | Nadie | Migración o procedimiento escrito |

Tampoco pongas reglas en un repositorio. Si aparece la palabra "permiso" o "puede", esa decisión es del Rol 1.

## 7. Contratos con las otras capas

### Lo que entregas al Rol 1: repositorios

| Acuerdo | Detalle |
|---|---|
| Nombres | Los de la sección 4 de Dominio y clases |
| Un registro | Objeto con nombres de columna, o `null` |
| Listado | `{ filas, total }` |
| `insertar` | Devuelve el identificador |
| `actualizar` | Devuelve la cantidad de filas cambiadas |
| `conexion` | Último parámetro, opcional. Si llega, se usa esa |
| Verdadero o falso | Conviertes 1 y 0 en `true` y `false` |
| Contraseña | `contrasena_hash` solo la devuelven `buscarPorCorreo` y `buscarConRol` |
| Fecha límite | Jueves de la primera semana |

### Lo que recibes

| De | Qué | Cuándo |
|---|---|---|
| Rol 1 | Puntos de acceso en `desarrollo` | Martes de la segunda semana |
| Rol 2 | Pantallas conectadas | Miércoles de la segunda semana |
| Rol 2 | APK firmado | Iteraciones 6 y 7 |

### Lo que entregas a todos

- Una base que se crea desde cero con `npm run bd:reiniciar`.
- Resultados de prueba el jueves de la segunda semana.
- Un ambiente de ensayo disponible desde la iteración 3.

## 8. Convenciones que aplicas

| Tema | Regla |
|---|---|
| Tablas | Plural y `snake_case`: `historial_tickets` |
| Columnas | `snake_case`, sin tildes ni `ñ` |
| Restricciones | `fk_tickets_id_tecnico`, `uq_usuarios_correo`, `ck_tickets_espera`, `ix_tickets_creado` |
| Migraciones | `004-tickets.sql` |
| Repositorio | Archivo `tickets.repositorio.js`, clase `RepositorioTickets` |
| SQL | Palabras reservadas en mayúsculas, una cláusula por línea, columnas nombradas |
| Valores | Siempre `?` |
| Orden | Columna elegida de una lista permitida |
| Nombre de la prueba | `devuelve null cuando el ticket no existe` |
| Pruebas | Preparar, actuar y comprobar |
| Commit | `funcion(bd): crea la tabla de tickets` |
| Rama | `funcion/HU-05-crear-ticket-datos` |

### Errores que se cometen con frecuencia

- Un `UPDATE` o `DELETE` sin `WHERE`. Escribe primero el `SELECT` con la misma condición.
- Unir texto en una consulta en lugar de usar `?`.
- Usar `LIMIT` sin `ORDER BY`. El orden puede cambiar entre páginas.
- Pasar `LIMIT ? OFFSET ?` a `execute` de mysql2 con números en texto. Conviértelos a entero y, si MySQL los rechaza, usa `query`, que también separa los valores.
- Probar solo el camino correcto.
- Guardar datos dentro de un contenedor sin volumen.
- Confundir ensayo con producción. El nombre del ambiente siempre está visible en la terminal.

## 9. ¿Cuándo está listo tu trabajo?

**Por cada tabla**

- [ ] Coincide con el diccionario: tipos, obligatorios, valores y restricciones.
- [ ] Tiene los índices del modelo.
- [ ] Se crea desde cero sin errores.
- [ ] Tiene semilla.

**Por cada repositorio**

- [ ] Cumple la firma acordada.
- [ ] Usa parámetros y columnas nombradas.
- [ ] Tiene pruebas con base de datos real.
- [ ] No contiene reglas de negocio.

**Por cada iteración**

- [ ] Se ejecutaron los casos previstos y hay evidencia.
- [ ] La colección de Postman pasa.
- [ ] Los errores tienen *issue* y severidad.
- [ ] El ensayo tiene la última versión.
- [ ] Puedes explicar cada consulta y cada prueba.

**Al final del proyecto**

- [ ] Casos aprobados: 98 % o más, sin errores altos ni medios.
- [ ] Restauración en menos de 4 horas, comprobada.
- [ ] Producción publicada y pruebas posteriores completas.
- [ ] Activos importados y lista de migración firmada.
- [ ] Manual técnico e informe de pruebas entregados.

## 10. Primera instrucción sugerida

> Soy el Rol 3 de Setto y estoy aprendiendo SQL. Lee este documento y el diccionario de datos. Vamos a construir [tabla, repositorio o prueba]. Primero explícame con un ejemplo qué guarda y cómo se relaciona. Después escribe solo la primera parte y dime cómo comprobarla en Workbench. Espera mi confirmación antes de seguir.
