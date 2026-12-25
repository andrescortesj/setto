# Propuesta técnica y económica

> **Nodo Tres Software S.A.S.**
> Propuesta N.º NT-2026-014 · Bogotá, 24 de diciembre de 2026 · Válida hasta el 23 de enero de 2027

**Para:** Hernán Darío Quintero, gerente administrativo y financiero
**Con copia a:** Luisa Fernanda Cárdenas, coordinadora de TI
**Empresa:** Distribuidora Altavela S.A.S.
**Asunto:** Mesa de ayuda e inventario TI — Setto

---

## 1. Presentación

Respetados Hernán y Luisa Fernanda:

Gracias por abrirnos las puertas de sus cuatro sedes y por el tiempo de su equipo. Con base en 4 entrevistas, 62 encuestas y la revisión de 200 registros, presentamos una solución para ordenar el soporte tecnológico y el inventario de equipos, junto con dos formas de ponerla en funcionamiento.

Nodo Tres Software está formado por tres personas que cubren servidor, interfaz, y datos y calidad. Trabajamos con entregas cada dos semanas para que vean el avance y lo corrijan a tiempo.

## 2. Valoración de la situación

| Hallazgo | Consecuencia para Altavela |
|---|---|
| 310 solicitudes al mes por cuatro canales | Repeticiones y olvidos |
| 27 de cada 100 sin cierre registrado | No se puede demostrar el servicio |
| 9 horas hábiles hasta la primera respuesta | Ventas y despachos detenidos |
| 18 de cada 100 equipos con datos errados | Riesgo de pérdida y problemas en revisoría |
| 6 horas al mes para armar el informe | Tiempo de coordinación mal usado |

**Beneficio estimado.** Si se evitan 15 minutos de seguimiento por solicitud, se liberan 77,5 horas al mes entre solicitantes y técnicos. Sumadas las 6 horas del informe, son 83,5 horas. Con un costo laboral promedio de $ 18.000 por hora, equivalen a **$ 1.503.000 al mes** y $ 18.036.000 al año.

## 3. Alcance

Incluye siete módulos: acceso y usuarios, tickets, tiempos de atención, inventario, base de conocimiento, reportes, y configuración con avisos. Se entrega como aplicación web y como APK para Android.

| Incluido | No incluido |
|---|---|
| Análisis, diseño, construcción y pruebas | Integración con el sistema contable |
| Puesta en producción | Descubrimiento automático de equipos |
| Migración de 420 activos desde un archivo CSV | Corrección en campo del inventario |
| Capacitación por rol, 3 sesiones de 45 minutos | Aplicación para iOS |
| Manual técnico y manual de usuario | Compra de equipos para usuarios |
| Garantía de 12 meses | Funciones nuevas después de la entrega |

El detalle está en la [especificación de requisitos](../02-requisitos/01-especificacion-requisitos.md).

---

## 4. Opciones

Las dos opciones entregan **el mismo software**. Cambia el lugar donde funciona.

### Opción 1. Servidor virtual en la nube (recomendada)

| Aspecto | Detalle |
|---|---|
| Infraestructura | Servidor virtual con 2 vCPU, 4 GB de memoria y 80 GB SSD |
| Proveedor | NubeAndes Servicios Digitales |
| Acceso | Desde cualquier sede o red móvil |
| Copias | Diarias, cifradas y fuera del servidor |
| Listo para usar | El día de la publicación |
| Crecimiento | Se amplía sin cambiar equipos |

**Ventajas:** inversión inicial menor, acceso igual para las cuatro sedes y sin mantenimiento de equipos.
**Desventajas:** pago anual y dependencia de internet.

#### Cotización de la opción 1

| N.º | Concepto | Cantidad | Unidad | Valor unitario | Valor total |
|---:|---|---:|---|---:|---:|
| 1 | Liderazgo, servidor y arquitectura (Integrante 1) | 300 | hora | $ 45.000 | $ 13.500.000 |
| 2 | Interfaz y experiencia (Integrante 2) | 300 | hora | $ 35.000 | $ 10.500.000 |
| 3 | Datos, calidad y operación (Integrante 3) | 300 | hora | $ 35.000 | $ 10.500.000 |
| 4 | Servidor virtual | 12 | mes | $ 96.000 | $ 1.152.000 |
| 5 | Almacenamiento externo de copias, 50 GB | 12 | mes | $ 20.000 | $ 240.000 |
| 6 | Dominio `setto.com.co` | 1 | año | $ 90.000 | $ 90.000 |
| 7 | Etiquetas QR de poliéster, 50 × 30 mm | 500 | unidad | $ 600 | $ 300.000 |
| 8 | Contingencia, 10 % de los servicios | 1 | global | $ 3.450.000 | $ 3.450.000 |
| | **Subtotal** | | | | **$ 39.732.000** |
| | IVA 19 % | | | | $ 7.549.080 |
| | **Total primer año** | | | | **$ 47.281.080** |

### Opción 2. Servidor propio en la sede Principal

| Aspecto | Detalle |
|---|---|
| Infraestructura | Servidor físico, UPS y disco de copias en Bogotá |
| Acceso | Desde las sedes por internet con IP fija |
| Copias | Diarias, en disco externo que se retira cada semana |
| Listo para usar | De 4 a 6 semanas por compra e instalación |
| Crecimiento | Requiere comprar componentes |

**Ventajas:** los datos permanecen en la empresa y no hay pago de servidor.
**Desventajas:** inversión inicial mayor. Si falla la energía o el internet de Bogotá, se detienen las cuatro sedes. Exige mantener el equipo.

#### Cotización de la opción 2

| N.º | Concepto | Cantidad | Unidad | Valor unitario | Valor total |
|---:|---|---:|---|---:|---:|
| 1 | Liderazgo, servidor y arquitectura (Integrante 1) | 300 | hora | $ 45.000 | $ 13.500.000 |
| 2 | Interfaz y experiencia (Integrante 2) | 300 | hora | $ 35.000 | $ 10.500.000 |
| 3 | Datos, calidad y operación (Integrante 3) | 300 | hora | $ 35.000 | $ 10.500.000 |
| 4 | Servidor de torre, 6 núcleos, 32 GB, 2 discos de 1 TB en espejo | 1 | unidad | $ 14.800.000 | $ 14.800.000 |
| 5 | UPS de 1.500 VA | 1 | unidad | $ 2.400.000 | $ 2.400.000 |
| 6 | Disco externo de 2 TB | 1 | unidad | $ 650.000 | $ 650.000 |
| 7 | Instalación y aseguramiento del servidor | 40 | hora | $ 45.000 | $ 1.800.000 |
| 8 | IP fija y energía | 12 | mes | $ 160.000 | $ 1.920.000 |
| 9 | Dominio `setto.com.co` | 1 | año | $ 90.000 | $ 90.000 |
| 10 | Etiquetas QR de poliéster, 50 × 30 mm | 500 | unidad | $ 600 | $ 300.000 |
| 11 | Contingencia, 10 % de los servicios de desarrollo | 1 | global | $ 3.450.000 | $ 3.450.000 |
| | **Subtotal** | | | | **$ 59.910.000** |
| | IVA 19 % | | | | $ 11.382.900 |
| | **Total primer año** | | | | **$ 71.292.900** |

El IVA se aplica a todo el subtotal para simplificar la comparación. La factura final discriminará los conceptos según su tratamiento tributario.

---

## 5. Estimación y comparación de costos

### 5.1 Esfuerzo

| Actividad | Horas |
|---|---:|
| Análisis y diseño (noviembre y diciembre de 2026) | 180 |
| Preparación del entorno (iteración 0) | 90 |
| Construcción y pruebas (iteraciones 1 a 6) | 540 |
| Estabilización, despliegue, capacitación y entrega (iteración 7) | 90 |
| **Total** | **900** |

### 5.2 Costo a tres años, con IVA

| Concepto | Opción 1 | Opción 2 |
|---|---:|---:|
| Primer año | $ 47.281.080 | $ 71.292.900 |
| Operación de los años 2 y 3 | $ 3.527.160 | $ 4.783.800 |
| Soporte opcional de los años 2 y 3 | $ 11.424.000 | $ 11.424.000 |
| **Total a tres años** | **$ 62.232.240** | **$ 87.500.700** |

**Cómo se calcula.** Operación anual de la opción 1: servidor, copias y dominio, $ 1.482.000 más IVA. Opción 2: IP, energía y dominio, $ 2.010.000 más IVA. Soporte: $ 4.800.000 anuales más IVA. No se incluye inflación.

### 5.3 Comparación

| Criterio | Peso | Opción 1 | Opción 2 |
|---|---:|---:|---:|
| Costo a tres años | 30 % | 5 | 3 |
| Disponibilidad para las cuatro sedes | 25 % | 5 | 3 |
| Tiempo de puesta en marcha | 15 % | 5 | 2 |
| Facilidad de operación | 20 % | 4 | 2 |
| Control físico de los datos | 10 % | 3 | 5 |
| **Puntaje ponderado (sobre 5)** | **100 %** | **4,60** | **2,85** |

## 6. Recomendación

Recomendamos la **opción 1**. Cuesta $ 24.011.820 menos el primer año y $ 25.268.460 menos en tres años, funciona igual en todas las sedes y no obliga a TI a cuidar un servidor. El desarrollo no cambia: si más adelante se prefiere un servidor propio, los contenedores se trasladan en una jornada.

Frente al beneficio estimado de $ 18.036.000 al año, la inversión del primer año se recupera en cerca de **32 meses**.

### 6.1 ¿Por qué no un producto existente?

| Alternativa | Por qué no se recomienda |
|---|---|
| GLPI, gratuito y de código abierto | Muy completo, pero con decenas de módulos que Altavela no usaría. Exige más administración y capacitación |
| Servicio en la nube por suscripción | Un referente de $ 220.000 por agente al mes equivale a $ 15.840.000 anuales para 6 agentes, antes de IVA, y el costo no termina |
| Seguir con hojas de cálculo | Mantiene los problemas encontrados |

---

## 7. Cronograma y pagos

| Hito | Fecha | Pago | Valor |
|---|---|---:|---:|
| Firma e inicio | 18 de enero de 2027 | 30 % | $ 14.184.324 |
| Ciclo completo de tickets demostrado | 2 de abril de 2027 | 40 % | $ 18.912.432 |
| Entrega final firmada | 14 de mayo de 2027 | 30 % | $ 14.184.324 |
| **Total** | | **100 %** | **$ 47.281.080** |

## 8. Términos y condiciones

| Tema | Condición |
|---|---|
| Vigencia | 30 días calendario desde la fecha de la propuesta |
| Forma de pago | Transferencia a 15 días de la factura |
| Cambios de alcance | Se cotizan por escrito, o reemplazan una función de tamaño igual |
| Responsabilidades de Altavela | Entregar el inventario antes del 30 de abril de 2027, designar a la dueña del producto y responder dudas en 2 días hábiles |
| Garantía | 12 meses para corregir errores frente a los requisitos aprobados. Las librerías de terceros se rigen por su propia licencia |
| Soporte posterior | Opcional, $ 4.800.000 anuales más IVA |
| Propiedad intelectual | Altavela recibe los derechos patrimoniales al terminar el pago. Nodo Tres conserva los derechos morales y el conocimiento general |
| Código fuente | Se entrega completo, con documentos y accesos |
| Datos personales | Altavela es responsable y Nodo Tres encargado, según la Ley 1581 de 2012 |
| Confidencialidad | Durante el proyecto y 2 años después |
| Contingencia | Se factura solo si se usa y con autorización escrita. Si no se usa, se descuenta del último pago con su IVA |
| Terminación anticipada | Aviso de 15 días y pago de lo ejecutado |

## 9. Ajustes acordados con el cliente

Versión presentada el 17 de diciembre de 2026 y ajustada el 24 de diciembre.

| Sugerencia de Altavela | Respuesta |
|---|---|
| Reducir el primer pago de 40 % a 30 % | Aceptada |
| Incluir la garantía durante 12 meses y no 6 | Aceptada, sin nuevas funciones |
| Agregar avisos por WhatsApp | No aceptada en esta versión. Queda como idea futura |
| Etiquetar los equipos | Aceptada. Se incluyen 500 etiquetas. La instalación la hace TI |

## 10. Aceptación

| Por Distribuidora Altavela S.A.S. | Por Nodo Tres Software S.A.S. |
|---|---|
| Nombre: Hernán Darío Quintero | Nombre: Integrante 1 |
| Cargo: Gerente administrativo y financiero | Cargo: Líder técnico |
| Opción elegida: 1 | |
| Firma: ______________________ | Firma: ______________________ |
| Fecha: ______________________ | Fecha: ______________________ |
