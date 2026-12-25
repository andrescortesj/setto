# Respaldo y continuidad

> Setto · Versión 1.0 · 24 de diciembre de 2026 · Responsable: Integrante 3

## 1. Objetivos

| Objetivo | Significado | Valor |
|---|---|---|
| **RPO** | Cuánta información se puede perder como máximo | 24 horas |
| **RTO** | En cuánto tiempo debe volver el servicio | 4 horas |
| **Disponibilidad** | Tiempo en servicio dentro del horario hábil | 99 % mensual |

Un mes tiene cerca de 210 horas hábiles, así que se toleran hasta 2,1 horas de interrupción.

## 2. Análisis de impacto

| Función | Impacto si falla 1 hora | Si falla 1 día | Prioridad de recuperación |
|---|---|---|---:|
| Iniciar sesión | Alto | Crítico | 1 |
| Crear y atender tickets | Medio | Alto | 2 |
| Consultar activos | Bajo | Medio | 3 |
| Avisos | Bajo | Bajo | 4 |
| Artículos | Bajo | Bajo | 5 |
| Reportes | Bajo | Bajo | 6 |

**Plan alterno.** Si Setto no está disponible por más de 30 minutos, TI recibe llamadas en la extensión 200 y anota las solicitudes en un formato impreso con los campos del ticket. Al volver el servicio, los técnicos las registran.

## 3. Copias de seguridad

| Aspecto | Decisión |
|---|---|
| Qué se copia | Base de datos completa y carpeta de adjuntos |
| Cuándo | Todos los días a las 23:00. Además, antes de cada publicación |
| Herramienta | `mysqldump` con lectura consistente, comprimido |
| Cifrado | Con `age` y una clave pública. La clave privada la guarda la coordinadora de TI fuera del servidor |
| Dónde | Disco del servidor y almacenamiento externo de otro proveedor |
| Conservación | 7 diarias, 4 semanales y 6 mensuales |
| Comprobación diaria | El archivo existe, tiene tamaño normal y su suma SHA-256 coincide |
| Comprobación completa | Restauración en ensayo cada 3 meses |
| Quién ve las copias | Coordinadora de TI y Rol 3 durante la garantía |

Se cumple la regla **3-2-1**: tres copias de los datos (la original y dos copias), en dos medios distintos y una fuera del servidor.

La configuración y el código no necesitan copia adicional, porque están en GitHub. Los secretos se guardan en el gestor de contraseñas de la coordinación de TI.

```mermaid
flowchart LR
    A([23:00]) --> B[Exportar base de datos] --> C[Empaquetar adjuntos] --> D[Cifrar] --> E[Calcular suma SHA-256]
    E --> F[Guardar en el servidor] --> G[Enviar al almacenamiento externo] --> H{¿Coincide la suma?}
    H -- Sí --> I[Eliminar las vencidas] --> J([Registrar éxito])
    H -- No --> K[Reintentar una vez] --> L([Registrar falla y avisar])
```

## 4. Restauración

| Paso | Actividad | Tiempo previsto |
|---:|---|---:|
| 1 | Confirmar la falla y avisar a los usuarios | 15 min |
| 2 | Decidir: reparar, volver a la versión anterior o restaurar | 15 min |
| 3 | Crear un servidor nuevo, si el actual no sirve | 40 min |
| 4 | Instalar Docker y copiar la infraestructura | 30 min |
| 5 | Descargar, comprobar y descifrar la última copia | 20 min |
| 6 | Restaurar base de datos y adjuntos | 30 min |
| 7 | Encender servicios y ejecutar pruebas posteriores | 30 min |
| 8 | Apuntar el dominio al servidor nuevo y avisar | 30 min |
| | **Total** | **210 min (3 h 30 min)** |

El total deja 30 minutos de margen frente al RTO. El registro del dominio se configura con 5 minutos de vigencia, para que el cambio se propague pronto.

### 4.1 Comprobación después de restaurar

- La cantidad de usuarios, tickets y activos coincide con el registro de la copia.
- El último ticket tiene la fecha esperada.
- Cinco adjuntos al azar se abren.
- Un usuario de cada rol inicia sesión.
- Se cambia `JWT_SECRETO` si la causa fue un incidente de seguridad.

### 4.2 Simulacros

| Fecha | Escenario | Criterio |
|---|---|---|
| 6 de mayo de 2027 | Restaurar en ensayo antes de publicar | Menos de 4 horas |
| Agosto de 2027 | Pérdida completa del servidor | Menos de 4 horas |
| Noviembre de 2027 | Borrado accidental de datos | Se recupera el estado del día anterior |

## 5. Redundancia

| Componente | Redundancia actual | Si se necesita más |
|---|---|---|
| Servidor | Uno, reemplazable en menos de 4 horas | Dos servidores con balanceador |
| Base de datos | Una, con copia diaria | Réplica de MySQL en otro servidor |
| Adjuntos | Disco y copia externa | Almacenamiento de objetos |
| Contenedores | Reinicio automático | Varias instancias de la API |
| Dominio | Servidores de nombres del registrador | Segundo proveedor |

**Por qué no hay un clúster.** Un clúster une varios servidores para que uno reemplace a otro (alta disponibilidad), repartan la carga o sumen capacidad de cálculo. Para 25 usuarios simultáneos duplicaría costo y complejidad. El objetivo de 4 horas se cumple sin él. Se reconsidera si la empresa exige menos de 1 hora o si se superan 100 usuarios simultáneos.

## 6. Gestión de riesgos

Probabilidad e impacto de 1 a 3. El nivel es su producto.

| N.º | Riesgo | Prob. | Imp. | Nivel | Prevención | Respuesta |
|---:|---|---:|---:|---:|---|---|
| 1 | Falla del servidor | 1 | 3 | 3 | Proveedor con 99,9 % | Restaurar en uno nuevo |
| 2 | Borrado o cambio accidental de datos | 2 | 3 | 6 | Sin borrado en la aplicación, privilegios limitados | Restaurar la copia |
| 3 | Copia dañada o inexistente | 1 | 3 | 3 | Comprobación diaria y simulacros | Usar la anterior |
| 4 | Contraseña de administrador robada | 2 | 3 | 6 | Contraseñas largas y bloqueo | Desactivar, cambiar secretos y revisar el historial |
| 5 | Publicación con error | 2 | 2 | 4 | Ensayo y copia previa | Volver a la versión anterior |
| 6 | Vulnerabilidad en una librería | 2 | 2 | 4 | Avisos de Dependabot | Actualizar y publicar |
| 7 | Caída de internet en una sede | 2 | 1 | 2 | Datos móviles | Usar el celular |
| 8 | Vencimiento de dominio o servidor | 1 | 3 | 3 | Pago anual y recordatorio 30 días antes | Renovar |
| 9 | Disco lleno | 1 | 2 | 2 | Revisión semanal | Ampliar o depurar copias |
| 10 | Pérdida de la clave privada de cifrado | 1 | 3 | 3 | Dos copias en lugares distintos | Generar una nueva y hacer copia inmediata |

| Nivel | Tratamiento |
|---:|---|
| 1 a 2 | Aceptar y vigilar |
| 3 a 4 | Reducir y revisar cada trimestre |
| 6 a 9 | Actuar antes de publicar |

## 7. Atención de incidentes

```mermaid
flowchart LR
    A[Detectar] --> B[Clasificar] --> C[Contener] --> D[Recuperar] --> E[Informar] --> F[Aprender]
```

| Etapa | Qué se hace |
|---|---|
| Detectar | Alerta de vigilancia o reporte de un usuario |
| Clasificar | Crítico: nadie puede entrar o hay exposición de datos. Mayor: falla un módulo. Menor: molestia |
| Contener | Apagar el acceso afectado sin borrar evidencia |
| Recuperar | Aplicar la corrección, la versión anterior o la restauración |
| Informar | A usuarios, qué pasó y cuándo vuelve. Si hay datos personales expuestos, la empresa lo reporta a la Superintendencia de Industria y Comercio dentro de los 15 días hábiles siguientes a la detección |
| Aprender | Informe breve en 3 días hábiles, con causa y acciones |

### 7.1 Contactos

| Función | Persona | Reemplazo |
|---|---|---|
| Decide y comunica | Luisa Fernanda Cárdenas | Hernán Darío Quintero |
| Recupera el servicio | Integrante 3 | Integrante 1 |
| Corrige la aplicación | Integrante 1 | Integrante 2 |
| Atiende el plan alterno | Camilo Ospina | Sandra Mejía |

### 7.2 Mensaje para usuarios

> Setto no está disponible desde las [hora]. Estamos trabajando para recuperarla y esperamos tenerla lista a las [hora]. Mientras tanto, llama a la extensión 200. Tu información está a salvo.

La última frase se incluye solo si está comprobada.
