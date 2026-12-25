# Mantenimiento, soporte y migración

> Setto · Versión 1.0 · 24 de diciembre de 2026 · Responsable: Integrante 3

El plan sigue las siete secciones de referencia de la norma **ISO 14724**: descripción del sistema, proceso de implementación, análisis de modificación y problemas, implementación de modificación, aceptación y revisión, migración y retiro.

## 1. Descripción del sistema

| Aspecto | Detalle |
|---|---|
| Producto | Setto 1.0.0 |
| Propósito | Mesa de ayuda e inventario TI de Distribuidora Altavela S.A.S. |
| Componentes | Cliente React, API Express, MySQL, Caddy y aplicación Android |
| Ubicación | Servidor virtual con Docker, en `https://setto.com.co` |
| Usuarios | 250 activos, en tres roles |
| Documentos | Repositorio `setto`, carpeta `docs/` |
| Periodo del plan | 15 de mayo de 2027 al 14 de mayo de 2028, durante la garantía |

## 2. Proceso de implementación del mantenimiento

### 2.1 Responsables

| Función | Persona | Tarea |
|---|---|---|
| Solicita y prioriza | Coordinadora de TI | Reporta fallas y aprueba cambios |
| Coordina | Integrante 1 | Analiza, asigna y decide |
| Corrige la interfaz | Integrante 2 | Cambios en `cliente/` |
| Opera y comprueba | Integrante 3 | Copias, pruebas y publicación |

### 2.2 Tipos

| Tipo | Cuándo | Ejemplo | Cubierto por la garantía |
|---|---|---|:---:|
| **Correctivo** | Algo no cumple lo aprobado | Una fecha límite mal calculada | Sí |
| **Preventivo** | Antes de que falle | Actualizar librerías y revisar disco | Sí |
| **Adaptativo** | Cambia el entorno | Nueva versión de Android | Con cotización |
| **Perfectivo** | Mejora o función nueva | Avisos por correo | Con cotización |

### 2.3 Mantenimiento preventivo

| Actividad | Frecuencia | Responsable | Duración |
|---|---|---|---|
| Comprobar copia y disponibilidad | Diaria, automática | Integrante 3 | Solo si hay alerta |
| Revisar disco y registros de errores | Semanal | Integrante 3 | 15 min |
| Revisar avisos de seguridad de librerías | Quincenal | Integrante 1 | 30 min |
| Actualizar sistema e imágenes con parches | Mensual | Integrante 3 | 1 h |
| Revisar consultas lentas e índices | Trimestral | Integrante 3 | 1 h |
| Simulacro de restauración | Trimestral | Integrante 3 | 4 h |
| Revisar cuentas activas y privilegios | Trimestral | Coordinadora de TI | 1 h |
| Cambiar secretos | Semestral | Integrante 3 | 1 h |
| Cargar festivos del año siguiente | Anual, en diciembre | Coordinadora de TI | 10 min |
| Revisar versiones LTS | Anual, en noviembre | Integrante 1 | 4 h |

### 2.4 Cronograma del primer año

| Actividad | may | jun | jul | ago | sep | oct | nov | dic | ene | feb | mar | abr |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Acompañamiento diario | ● | | | | | | | | | | | |
| Parches mensuales | | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● |
| Simulacro de restauración | ● | | | ● | | | ● | | | ● | | |
| Consultas e índices | | | | ● | | | ● | | | ● | | |
| Cuentas y privilegios | | | | ● | | | ● | | | ● | | |
| Cambio de secretos | | | | | | | ● | | | | | ● |
| Revisión de versiones | | | | | | | ● | | | | | |
| Festivos | | | | | | | | ● | | | | |
| Reunión de balance | | ● | | | ● | | | ● | | | ● | |

Los parches se aplican el primer martes hábil del mes, de 18:00 a 20:00, con aviso de 3 días.

## 3. Análisis de modificación y problemas

```mermaid
flowchart TD
    A([Reporte de la coordinadora de TI]) --> B[Registrar issue]
    B --> C{¿Se puede reproducir?}
    C -- No --> D[Pedir más datos] --> C
    C -- Sí --> E{¿Incumple un requisito?}
    E -- Sí --> F[Correctivo: asignar severidad]
    E -- No --> G[Mejora: estimar y cotizar]
    G --> H{¿Aprobada?}
    H -- No --> I([Archivar con motivo])
    H -- Sí --> J[Planear]
    F --> J
    J --> K([Pasar a implementación])
```

**Datos del reporte:** qué se esperaba, qué ocurrió, pasos, usuario y rol, hora, dispositivo, captura y código de error (`id_peticion`).

**Análisis de impacto.** Antes de cambiar se responde: qué capas toca, qué contratos afecta, si modifica datos existentes, qué pruebas lo cubren y cómo se devuelve.

## 4. Implementación, aceptación y revisión

### 4.1 Implementación de la modificación

1. Crear una rama `correccion/` o `urgente/`.
2. Escribir una prueba que reproduzca el problema.
3. Corregir y comprobar.
4. Actualizar la documentación afectada.
5. Revisar entre compañeros e integrar.
6. Publicar en ensayo.
7. Hacer copia, publicar en producción y ejecutar pruebas posteriores.

### 4.2 Aceptación y revisión

| Criterio | Quién lo confirma |
|---|---|
| El problema ya no ocurre | Quien lo reportó |
| La regresión pasa | Integrante 3 |
| La documentación está al día | Integrante 1 |
| El *issue* tiene causa y solución | Integrante 1 |

Cada trimestre se revisan cantidad de fallas, tiempo de solución, causas repetidas y satisfacción. Si un módulo acumula más de 3 fallas en un trimestre, se planea una revisión de fondo.

---

## 5. Migración de datos

La migración inicial pasa 420 activos de tres hojas de cálculo a la base de datos. **Los usuarios no se migran:** cada persona se registra y acepta la política de datos. **Las solicitudes antiguas tampoco**, porque no tienen datos completos. Las hojas originales se conservan como archivo de consulta.

### 5.1 Plan

| Paso | Actividad | Responsable | Fecha (2027) |
|---:|---|---|---|
| 1 | Unir las tres hojas en un solo CSV | Coordinadora de TI | Antes del 30 de abril |
| 2 | Corregir sedes, tipos y seriales repetidos | Coordinadora de TI con el Rol 3 | 3 y 4 de mayo |
| 3 | Importar en ensayo y revisar el informe | Rol 3 | 5 de mayo |
| 4 | Corregir rechazados | Coordinadora de TI | 6 y 7 de mayo |
| 5 | Copia previa e importación en producción | Rol 3 | 11 de mayo |
| 6 | Comprobar totales y muestra | Rol 3 y coordinadora de TI | 12 de mayo |
| 7 | Asignar responsables cuando se registren los usuarios | Técnicos | 12 al 31 de mayo |

### 5.2 Correspondencia de columnas

| Hoja de cálculo | Columna en `activos` | Transformación |
|---|---|---|
| Placa | `codigo_inventario` | Formato `ALT-XXX-0000` |
| Tipo | `id_tipo_activo` | Equivalencia con el catálogo |
| Marca | `marca` | Quitar espacios |
| Modelo | `modelo` | Quitar espacios |
| Serial | `serial` | Mayúsculas. Sin serial: `SIN-SERIAL-` y el código |
| Sede | `id_sede` | Equivalencia con el catálogo |
| Responsable | No se importa. Queda en `observaciones` como "Responsable anterior" | La asignación se confirma en persona |
| Fecha de compra | `fecha_compra` | `AAAA-MM-DD`. Vacía si se desconoce |
| Observaciones | `observaciones` | Recortar a 500 caracteres |

Todos entran como `disponible`, con un movimiento de `registro` cuya observación es "Migración inicial". Las filas con error no se importan y aparecen en un informe con número de fila y motivo. Repetir la importación no duplica, porque el código es único.

### 5.3 Lista de chequeo de migración

| N.º | Verificación | Sí | No | Observación |
|---:|---|:---:|:---:|---|
| **Antes** | | | | |
| 1 | El CSV está en UTF-8 y tiene los encabezados acordados | ☐ | ☐ | |
| 2 | No hay códigos ni seriales repetidos | ☐ | ☐ | |
| 3 | Sedes y tipos existen en los catálogos | ☐ | ☐ | |
| 4 | Se hizo copia de seguridad y se comprobó | ☐ | ☐ | |
| 5 | El ensayo terminó sin errores | ☐ | ☐ | |
| 6 | Se avisó a los usuarios | ☐ | ☐ | |
| **Durante** | | | | |
| 7 | Se registró la hora de inicio | ☐ | ☐ | |
| 8 | Se guardó el informe de filas rechazadas | ☐ | ☐ | |
| 9 | No hubo errores en el registro de la API | ☐ | ☐ | |
| **Después** | | | | |
| 10 | Filas importadas más rechazadas igual al total del CSV | ☐ | ☐ | |
| 11 | Los totales por sede coinciden: 190, 90, 80 y 60 | ☐ | ☐ | |
| 12 | 20 activos al azar coinciden con su equipo físico | ☐ | ☐ | |
| 13 | Cada activo tiene su movimiento de registro | ☐ | ☐ | |
| 14 | Las tildes se ven bien | ☐ | ☐ | |
| 15 | Se hizo una copia posterior | ☐ | ☐ | |

### 5.4 Registro de modificaciones y adaptaciones

| Campo | Contenido |
|---|---|
| Código | `MOD-nn` |
| Fecha y hora | Momento del cambio |
| Elemento | Tabla, archivo o configuración |
| Descripción | Qué se cambió |
| Motivo | Por qué fue necesario |
| Responsable | Quien lo hizo |
| Comprobado por | Persona distinta |
| Resultado | Correcto, con observación o devuelto |

### 5.5 Lista de chequeo de copias

| N.º | Verificación | Frecuencia | Sí | No |
|---:|---|---|:---:|:---:|
| 1 | Existe la copia del día en el servidor | Diaria | ☐ | ☐ |
| 2 | Existe la copia externa | Diaria | ☐ | ☐ |
| 3 | La suma SHA-256 coincide | Diaria | ☐ | ☐ |
| 4 | El tamaño es similar al del día anterior | Diaria | ☐ | ☐ |
| 5 | Se conservan 7, 4 y 6 copias | Mensual | ☐ | ☐ |
| 6 | La restauración completa funcionó | Trimestral | ☐ | ☐ |
| 7 | La clave privada está disponible en sus dos lugares | Trimestral | ☐ | ☐ |

### 5.6 Migraciones futuras

Los cambios de estructura se hacen con migraciones numeradas y se prueban en ensayo con una copia anonimizada. Para cambiar de servidor se restaura la última copia y se apunta el dominio al nuevo.

---

## 6. Retiro

Cuando la empresa reemplace Setto:

1. Avisar a los usuarios con 60 días.
2. Dejar el sistema en solo lectura en la fecha acordada.
3. Exportar tickets y activos a CSV, y entregar una copia completa cifrada.
4. Comprobar que la empresa puede abrir los archivos.
5. Conservar la copia durante el tiempo que definan sus políticas.
6. Anonimizar o borrar los datos personales que ya no tengan finalidad.
7. Borrar servidor, almacenamiento y credenciales, y cancelar los contratos.
8. Firmar el acta de retiro.

---

## 7. Acuerdo de servicio del soporte

Este acuerdo es entre Nodo Tres y Altavela, y trata de **fallas del software**. No se debe confundir con los tiempos de atención de los tickets, que son internos de Altavela.

| Severidad | Ejemplo | Primera respuesta | Solución o alternativa |
|---|---|---:|---:|
| **Alto** | Nadie puede entrar o hay pérdida de datos | 1 hora hábil | 8 horas hábiles |
| **Medio** | No se puede exportar | 4 horas hábiles | 3 días hábiles |
| **Bajo** | Un texto mal escrito | 1 día hábil | Siguiente publicación |

| Condición | Valor |
|---|---|
| Horario de atención | Lunes a viernes de 8:00 a 18:00, sin festivos |
| Canal | *Issues* del repositorio y teléfono para severidad alta |
| Disponibilidad comprometida | 99 % mensual en horario hábil |
| Se excluye | Fallas del proveedor, de internet, mantenimiento avisado y cambios hechos por terceros |
| Informe | Trimestral, con cantidad de casos y cumplimiento |
| Compensación | Si la disponibilidad baja de 99 % dos meses seguidos por causa de Nodo Tres, la garantía se extiende un mes |

La recuperación por pérdida total del servidor sigue el RTO de 4 horas del [plan de continuidad](02-respaldo-y-continuidad.md).

### 7.1 Niveles

| Nivel | Quién | Qué atiende |
|---|---|---|
| 1 | Coordinación de TI de Altavela | Dudas de uso, cuentas y catálogos |
| 2 | Integrante 3 | Operación, copias y configuración |
| 3 | Integrantes 1 y 2 | Errores de programación |
