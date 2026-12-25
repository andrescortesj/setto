# Control de versiones con Git y GitHub

> Setto · Versión 1.0 · 24 de diciembre de 2026

## 1. Decisión

**Git** en cada equipo y **GitHub** como repositorio central, en un repositorio **público** llamado `setto`. Es público porque así GitHub permite proteger las ramas sin costo. Las historias, el código, la revisión y las pruebas automáticas quedan en el mismo lugar.

| | Git local | Repositorio remoto (GitHub) |
|---|---|---|
| Dónde está | En el equipo de cada integrante | En internet |
| Qué guarda | Toda la historia y el trabajo sin publicar | La versión compartida |
| Necesita internet | No | Sí |
| Para qué sirve | Guardar avances y probar ideas | Integrar, revisar y respaldar |
| Quién lo ve | Solo su dueño | El equipo |
| Si se daña el equipo | Se pierde lo no publicado | Se conserva |

## 2. Ramas

```mermaid
gitGraph
    commit id: "inicio"
    branch desarrollo
    checkout desarrollo
    commit id: "iteración 0"
    branch funcion/HU-05-crear-ticket
    checkout funcion/HU-05-crear-ticket
    commit id: "servicio"
    commit id: "pruebas"
    checkout desarrollo
    merge funcion/HU-05-crear-ticket
    branch correccion/fecha-limite
    checkout correccion/fecha-limite
    commit id: "festivos"
    checkout desarrollo
    merge correccion/fecha-limite
    checkout main
    merge desarrollo tag: "v0.2.0"
```

En el diagrama, `main` representa la rama `principal`.

| Rama | Contenido | Quién escribe |
|---|---|---|
| `principal` | Lo que está o puede ir a producción | Nadie directamente. Solo por solicitud de integración |
| `desarrollo` | Lo integrado en la iteración actual | Nadie directamente. Solo por solicitud de integración |
| `funcion/HU-05-crear-ticket` | Una historia o parte de ella | Su autor |
| `correccion/fecha-limite-festivo` | Un error | Su autor |
| `documento/ajuste-contrato-tickets` | Cambios de documentación | Su autor |
| `urgente/ingreso-bloqueado` | Error grave en producción. Sale de `principal` | Su autor |

Cuando varias personas trabajan en la misma historia, cada una usa su rama con la capa al final: `funcion/HU-05-crear-ticket-interfaz`.

Una rama vive máximo **3 días**. Si tarda más, la tarea era muy grande.

## 3. Flujo diario

1. Actualizar `desarrollo`.
2. Crear la rama de la tarea.
3. Trabajar en partes pequeñas, con un commit por cada paso que funcione.
4. Ejecutar `npm run revisar` y `npm test`.
5. Subir la rama y abrir la solicitud de integración hacia `desarrollo`.
6. Atender la revisión.
7. Integrar con *squash*, para que quede un commit por tarea.
8. Borrar la rama.

## 4. Mensajes de commit

Formato: `tipo(alcance): descripción en presente`

| Tipo | Uso |
|---|---|
| `funcion` | Algo nuevo para el usuario |
| `correccion` | Arreglo de un error |
| `documento` | Solo documentación |
| `prueba` | Agregar o ajustar pruebas |
| `refactor` | Mejora interna sin cambiar el comportamiento |
| `estilo` | Formato |
| `tarea` | Configuración, librerías y mantenimiento |

**Alcances:** `acceso`, `usuarios`, `tickets`, `sla`, `activos`, `articulos`, `catalogos`, `avisos`, `reportes`, `bd`, `interfaz` e `infraestructura`.

| Bien | Mal |
|---|---|
| `funcion(tickets): calcula la prioridad con impacto y urgencia` | `cambios` |
| `correccion(sla): omite festivos al sumar horas` | `arreglo final ahora sí` |
| `documento(tickets): agrega el campo motivo al contrato` | `update` |

La primera línea tiene máximo 72 caracteres, sin punto final. Si hace falta, se explica el porqué después de una línea en blanco y se cierra con `Historia: HU-05`.

## 5. Solicitudes de integración

### 5.1 Reglas

- Una solicitud resuelve una cosa, con un máximo aproximado de 300 líneas.
- La revisa y aprueba **un** compañero distinto del autor. El Integrante 1, como líder técnico, puede integrar las suyas sin aprobación.
- Las comprobaciones automáticas deben pasar.
- La revisión se hace en menos de un día hábil.
- El autor integra cuando se cumplen la aprobación y las comprobaciones.

| Cambio en | Revisa |
|---|---|
| `servidor/`, menos `repositorios/` | Rol 3 |
| `servidor/src/repositorios/`, `base-datos/` | Rol 1 |
| `cliente/` | Rol 1 y, en temas visuales, Rol 3 |
| `pruebas/`, `infraestructura/` | Rol 2 |
| `docs/` | Los roles que usan el documento |

### 5.2 Contenido de la plantilla

| Sección | Qué se escribe |
|---|---|
| Qué cambia | Una o dos frases |
| Historia | `HU-nn` o *issue* |
| Cómo probarlo | Pasos numerados |
| Capturas | Si cambia la interfaz, en computador y celular |
| Lista de control | Pruebas, formato, documentación y sin secretos |

### 5.3 Qué mira quien revisa

1. ¿Cumple los criterios de aceptación?
2. ¿Respeta la separación de capas?
3. ¿Los permisos se verifican en el servidor?
4. ¿Se entiende sin explicación?
5. ¿Hay pruebas para las reglas nuevas?

Los comentarios hablan del código, no de la persona, y proponen una alternativa.

## 6. Integración continua

GitHub Actions ejecuta en cada solicitud de integración:

```mermaid
flowchart LR
    A[Solicitud] --> B[Instalar] --> C[ESLint y formato]
    B --> D[Pruebas unitarias]
    B --> E[Pruebas de integración<br/>con MySQL 8.4 temporal]
    B --> F[Compilar cliente]
    C & D & E & F --> G{¿Todo pasa?}
    G -- Sí --> H[Se puede integrar]
    G -- No --> I[Se bloquea]
```

La revisión de formato, las pruebas y la compilación corren en paralelo para dar respuesta en pocos minutos. Playwright se ejecuta al integrar en `principal`.

## 7. Protección del repositorio

- `principal` y `desarrollo` exigen solicitud y comprobaciones en verde a los tres integrantes. Nadie puede borrarlas ni reescribir su historia.
- Los integrantes 2 y 3 necesitan además una aprobación. El Integrante 1 está exento.
- Los tres integrantes activan la verificación en dos pasos.
- Se activan los avisos de Dependabot. Las actualizaciones de seguridad se revisan en cada iteración.
- Se activa la protección contra publicación de secretos (*push protection*).

### 7.1 Reglas de las ramas

Son dos, para que el Integrante 1 quede exento de la aprobación, pero no de las pruebas. Se crean en *Settings → Rules → Rulesets → New ruleset → New branch ruleset*:

| Campo | Regla 1 | Regla 2 |
|---|---|---|
| *Ruleset Name* | `Ramas protegidas` | `Aprobación de compañeros` |
| *Enforcement status* | *Active* | *Active* |
| *Bypass list* | Vacía | *Repository admin*, con la opción *For pull requests only* |
| *Target branches* | `principal` y `desarrollo` | `principal` y `desarrollo` |
| *Restrict deletions* | Sí | No |
| *Require a pull request before merging* | Sí, con 0 aprobaciones | Sí, con 1 aprobación |
| *Require status checks to pass* | `ESLint y formato` y `Pruebas unitarias` | No |
| *Block force pushes* | Sí | No |

El Integrante 1 es el dueño del repositorio y, por eso, el único administrador. Los demás entran como colaboradores.

### 7.2 Cuidados por ser público

Cualquier persona puede ver el código, la historia, las solicitudes y los *issues*. Por eso:

- Solo se usan datos ficticios, también en capturas, evidencias y *issues*.
- Cada integrante firma sus commits con el correo privado que ofrece GitHub (`noreply`), no con el personal.
- Un problema de seguridad se conversa en privado con el equipo, nunca en un *issue*.
- Público no significa de código abierto. El repositorio no lleva licencia, así que nadie recibe permiso para reutilizar el código.

## 8. Versiones

Se usa versionado semántico, `mayor.menor.parche`.

| Versión | Cuándo |
|---|---|
| `v0.1.0` a `v0.6.0` | Al cerrar cada iteración de la 1 a la 6 |
| `v1.0.0` | Entrega del 14 de mayo de 2027 |
| `v1.0.1` | Corrección |
| `v1.1.0` | Función nueva compatible |

Cada versión tiene etiqueta en `principal` y notas con lo nuevo, lo corregido y lo pendiente.

## 9. Qué no se guarda en Git

| Se excluye | Razón |
|---|---|
| `node_modules/` | Se instala con `npm install` |
| `.env` y variantes, menos `.env.ejemplo` | Contiene secretos |
| `cliente/dist/` | Se genera al compilar |
| `cliente/android/` compilados: `build/`, `.gradle/`, `*.apk`, `*.aab`, `*.jks` | Generados o secretos de firma |
| `servidor/adjuntos/` | Datos de usuarios |
| `*.log` y `coverage/` | Resultados temporales |
| `pruebas/e2e/resultados/` | Resultados temporales |
| Copias `*.sql.gz` y `*.age` | Pueden contener datos reales |
| `.vscode/` personal, `.DS_Store`, `Thumbs.db` | Propios de cada equipo |

`package-lock.json` **sí** se guarda, porque fija las versiones exactas.

**Si se publica un secreto por error:** se cambia de inmediato. Borrarlo del último commit no basta, porque queda en la historia.

## 10. Comandos de referencia

### 10.1 Configuración inicial, una vez

| Comando | Qué hace |
|---|---|
| `git config --global user.name "Tu nombre"` | Define el autor |
| `git config --global user.email "tu-correo"` | Define el correo |
| `git config --global init.defaultBranch principal` | Nombre de la rama inicial |
| `git clone <direccion>` | Descarga el repositorio |

### 10.2 En el equipo (Git local)

| Comando | Qué hace |
|---|---|
| `git status` | Muestra qué cambió |
| `git switch desarrollo` | Cambia de rama |
| `git switch -c funcion/HU-05-crear-ticket` | Crea una rama y entra en ella |
| `git add <archivo>` | Prepara un archivo |
| `git diff --staged` | Muestra lo preparado |
| `git commit -m "funcion(tickets): crea tickets"` | Guarda un paso |
| `git log --oneline -10` | Muestra los últimos 10 commits |
| `git restore <archivo>` | Descarta cambios sin guardar. No se puede deshacer |
| `git stash` y `git stash pop` | Aparta cambios y los recupera |

### 10.3 Con GitHub (Git remoto)

| Comando | Qué hace |
|---|---|
| `git remote -v` | Muestra a qué repositorio está conectado |
| `git remote add origin <direccion>` | Conecta un repositorio existente |
| `git pull` | Trae y une cambios de la rama |
| `git fetch` | Trae información sin unirla |
| `git push -u origin funcion/HU-05-crear-ticket` | Sube la rama por primera vez |
| `git push` | Sube los siguientes commits |
| `git push origin --delete <rama>` | Borra la rama remota |

### 10.4 Resolver un conflicto

1. Con la rama propia abierta, ejecutar `git fetch` y `git merge origin/desarrollo`.
2. Abrir los archivos marcados. El editor muestra ambas versiones.
3. Decidir con el autor del otro cambio cuál queda, o combinarlas.
4. Probar que todo funciona.
5. `git add` y `git commit`.

### 10.5 Prohibido

- `git push --force` en ramas compartidas.
- Integrar con pruebas en rojo.
- Editar directamente en la página de GitHub código que no se ha probado.
