# Plan maestro de pruebas

> Setto · Versión 1.0 · 24 de diciembre de 2026 · Responsable: Integrante 3

## 1. Introducción

### 1.1 Objetivos

1. Comprobar que los 25 requisitos funcionales y los 15 no funcionales se cumplen.
2. Encontrar errores cerca del momento en que se cometen.
3. Dar al cliente evidencia para aceptar el producto.

### 1.2 Alcance

| Se prueba | No se prueba |
|---|---|
| Los 7 módulos, los 50 puntos de acceso y las 20 pantallas | El funcionamiento interno de librerías |
| Web en Chrome, Edge y Firefox, y APK en Android | iOS y navegadores sin soporte |
| Migración, copias y restauración | Ataques avanzados. Se cubren controles básicos |

## 2. Análisis de requisitos

| Grupo | Requisitos | Riesgo | Por qué | Profundidad |
|---|---|---|---|---|
| Acceso y permisos | RF-01 a RF-04 | Alto | Protege todos los datos | Muy alta |
| Ciclo del ticket | RF-05 a RF-13 | Alto | Es la función principal y tiene muchas reglas | Muy alta |
| Tiempos | RF-14 | Alto | El cálculo es delicado | Muy alta, en pruebas unitarias |
| Inventario | RF-15 a RF-18 | Medio | Un error afecta la confianza | Alta |
| Conocimiento | RF-19, RF-20 | Bajo | Pocas reglas | Media |
| Configuración y avisos | RF-21, RF-22 | Medio | Afecta a otros módulos | Media |
| Reportes | RF-23, RF-24 | Medio | Se usan para decidir | Alta en cálculos |
| Móvil | RF-25 | Medio | Depende del dispositivo | Media |

## 3. Funcionalidades

**Funcionalidades actuales.** El proyecto parte de cero, así que no hay funciones previas en producción. Desde la iteración 2, lo entregado antes es la base que no se puede dañar y se comprueba con pruebas de regresión.

**Funcionalidades nuevas por iteración**

| Iteración | Nuevas | Regresión |
|---|---|---|
| 1 | HU-01 a HU-04 | — |
| 2 | HU-05 a HU-07 | Acceso |
| 3 | HU-08 a HU-11 | Acceso y creación |
| 4 | HU-12, HU-13, HU-14 y HU-19 | Todo el ciclo |
| 5 | HU-15 a HU-18 y HU-21 | Tickets |
| 6 | HU-20, HU-22 a HU-25 | Tickets y activos |
| 7 | Ninguna | Todo |

---

## 4. Estrategia

### 4.1 Tipos de prueba

| Tipo | Qué comprueba | Herramienta | Quién la escribe | Beneficio |
|---|---|---|---|---|
| Unitaria | Una función o clase aislada | Vitest | Autor del código | Rápida y precisa |
| Integración | API con base de datos real | Vitest y Supertest | Rol 1 y Rol 3 | Descubre fallas entre capas |
| De componente | Un componente de React | Vitest y Testing Library | Rol 2 | Protege la interfaz |
| De API | Contratos y permisos | Postman | Rol 3 | Verifica lo acordado |
| Funcional (E2E) | Recorridos completos | Playwright | Rol 3 | Simula a una persona |
| Usabilidad | Facilidad de uso | Observación | Rol 2 | Reduce capacitación |
| Accesibilidad | WCAG 2.1 AA | Lighthouse, teclado y lector | Rol 2 | Incluye a todos |
| Rendimiento | Tiempo con 25 usuarios | autocannon | Rol 3 | Evita sorpresas |
| Seguridad básica | Permisos, inyección y archivos | Postman y revisión | Rol 1 | Protege datos |
| Aceptación | Que el cliente lo aprueba | Guion con el cliente | Todos | Permite cerrar |

### 4.2 Distribución

```mermaid
flowchart TB
    E["E2E · 6 recorridos"] --> A["API · 50 peticiones base y variantes"] --> I["Integración · unas 40 pruebas"] --> U["Unitarias y de componente · unas 120 pruebas"]
```

Hay muchas pruebas rápidas en la base y pocas lentas arriba. Las unitarias se concentran en `ServicioSla`, transiciones, permisos y validaciones.

### 4.3 Recorridos E2E

| N.º | Recorrido |
|---:|---|
| 1 | Registro, aprobación e ingreso |
| 2 | Ticket de principio a fin |
| 3 | Reapertura y segunda solución |
| 4 | Registro, asignación y devolución de un activo |
| 5 | Reporte con filtros y exportación |
| 6 | Permisos: un solicitante intenta abrir pantallas de administrador |

### 4.4 Criterios de entrada

- La historia cumple la definición de terminado en código.
- Las pruebas automáticas pasan.
- El ambiente tiene la semilla de demostración recién cargada.
- El contrato y la pantalla están actualizados.

### 4.5 Criterios de salida

| Criterio | Iteración | Entrega final |
|---|---|---|
| Casos planeados ejecutados | 100 % | 100 % |
| Casos aprobados | 90 % | 98 % |
| Errores altos abiertos | 0 | 0 |
| Errores medios abiertos | Hasta 3 | 0 |
| Errores bajos abiertos | Sin límite | Hasta 5, documentados |
| Cobertura en servicios | 70 % | 70 % |

### 4.6 Suspensión y reanudación

Se suspende si no se puede iniciar sesión, si falla más del 30 % de los casos o si el ambiente no responde. Se reanuda cuando la causa está corregida y pasan los casos 001 a 005.

---

## 5. Entornos

| Entorno | Software | Hardware | Datos |
|---|---|---|---|
| Local | Windows 10 u 11, Node 26, MySQL 8.4 | Portátil de 4 núcleos y 8 GB | Demostración |
| Automático | GitHub Actions con Ubuntu y MySQL 8.4 | Servidor compartido de GitHub | Demostración |
| Ensayo | Ubuntu Server 24.04, Docker, Caddy, Node 26 y MySQL 8.4 | Máquina virtual de 2 vCPU, 4 GB y 40 GB | Demostración y volumen |
| Móvil | Android 10 y una versión reciente | Un celular real y emulador de 360 × 640 | Ensayo |

El ensayo reproduce la configuración de producción, con menor tamaño de disco.

## 6. Procedimiento

```mermaid
flowchart LR
    A[Elegir casos] --> B[Reiniciar datos] --> C[Ejecutar y grabar pantalla] --> D{¿Coincide?}
    D -- Sí --> E[Aprobado]
    D -- No --> F[Rechazado y se crea issue] --> G[Corregir] --> H[Repetir caso y relacionados] --> D
    E --> I[Registrar evidencia]
```

1. Ejecuta alguien distinto del autor del código.
2. Se graba la pantalla en los casos manuales.
3. Se completa el formato del [caso de prueba](02-casos-prueba.md).
4. Los resultados se guardan en `pruebas/evidencias/iteracion-N/`.

### 6.1 Gravedad de los errores

| Severidad | Significado | Plazo |
|---|---|---|
| **Alto** | Impide trabajar, pierde datos o expone información | El mismo día |
| **Medio** | Falla una función, pero hay otra forma | En la iteración |
| **Bajo** | Detalle visual o de texto | Cuando haya espacio |

### 6.2 Instrumentos

| Instrumento | Formato |
|---|---|
| Caso de prueba | 15 campos |
| Reporte de error | *Issue* con pasos, esperado, obtenido, ambiente, severidad y captura |
| Resumen de iteración | Planeados, ejecutados, aprobados, rechazados y pendientes |
| Informe final | Consolidado, conclusiones y errores conocidos |

## 7. Herramientas

| Herramienta | Versión | Uso |
|---|---|---|
| Vitest | 5.1 | Unitarias, componentes e integración |
| Supertest | 7.3 | Peticiones a la API en integración |
| Testing Library | 16.3 | Componentes |
| Postman | Vigente | API |
| Playwright | 1.66 | E2E |
| autocannon | 9.0 | Rendimiento |
| Lighthouse | Incluido en Chrome | Accesibilidad y carga |
| Grabadora de Windows | Incluida | Evidencia |

## 8. Cronograma

| Actividad | Fechas (2027) | Responsable | Horas |
|---|---|---|---:|
| Validación con prototipos | 25 y 26 de enero | Rol 2 y Rol 3 | 6 |
| Preparar Vitest, Playwright y Postman | 18 al 29 de enero | Rol 3 | 10 |
| Pruebas de iteración 1 | 10 al 12 de febrero | Rol 3 | 8 |
| Pruebas de iteración 2 | 24 al 26 de febrero | Rol 3 | 8 |
| Pruebas de iteración 3 | 10 al 12 de marzo | Rol 3 | 8 |
| Pruebas de iteración 4 | 31 de marzo al 2 de abril | Rol 3 | 8 |
| Pruebas de iteración 5 | 14 al 16 de abril | Rol 3 | 8 |
| Pruebas de iteración 6 | 28 al 30 de abril | Rol 3 | 8 |
| Regresión completa y rendimiento | 3 al 5 de mayo | Todos | 18 |
| Seguridad y accesibilidad | 5 y 6 de mayo | Rol 1 y Rol 2 | 8 |
| Aceptación con el cliente | 7 de mayo | Todos | 6 |
| Prueba posterior a la publicación | 11 de mayo | Rol 3 | 3 |
| Informe final | 12 de mayo | Rol 3 | 4 |

Las pruebas que cada autor escribe con su código están incluidas en el tiempo de la historia.

## 9. Riesgos y contingencias

| Riesgo | Probabilidad | Impacto | Prevención | Contingencia |
|---|---|---|---|---|
| Las historias llegan tarde a prueba | Alta | Alto | Integrar el miércoles de la segunda semana | Probar por partes y priorizar lo esencial |
| El cálculo de horas falla en casos raros | Media | Alto | Ejemplos verificables y pruebas unitarias | Corregir y recalcular tickets afectados |
| El ambiente de ensayo es distinto a producción | Media | Medio | Los mismos contenedores | Repetir en producción antes de anunciar |
| Solo el Rol 3 sabe probar | Media | Medio | Cada autor escribe sus unitarias y todos ejecutan en la iteración 7 | Repartir los casos manuales |
| No hay celular con Android 10 | Media | Bajo | Emulador | Pedir prestado un equipo de Altavela |
| Datos de prueba contaminados | Alta | Bajo | Reiniciar antes de cada ronda | Volver a cargar la semilla |
| El cliente no está disponible | Baja | Medio | Fecha acordada desde enero | Delegar en Camilo Ospina |

## 10. Prueba de aceptación

| Actividad | Participante | Criterio |
|---|---|---|
| Crear un ticket desde el celular | Yesid Barrios | 2 minutos o menos |
| Seguir, calificar y reabrir | Paola Rentería | Sin ayuda |
| Tomar, pausar y resolver | Camilo Ospina | Sin ayuda |
| Asignar, aprobar cuentas y ver el tablero | Luisa Fernanda Cárdenas | Cifras coherentes |
| Entregar un equipo con QR | Camilo Ospina | Movimiento registrado |

Se acepta si todas las actividades se completan y no quedan errores altos ni medios.

## 11. Conclusiones

El plan concentra el esfuerzo en permisos, ciclo del ticket y cálculo de tiempos, donde un error cuesta más. La mayor parte se automatiza para repetirla sin costo en cada cambio.
