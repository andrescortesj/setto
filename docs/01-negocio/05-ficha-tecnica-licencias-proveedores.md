# Ficha técnica, licenciamiento y proveedores

> Setto · Versión 1.0 · 24 de diciembre de 2026

## 1. Ficha técnica del producto

| Campo | Contenido |
|---|---|
| Código de la ficha | FT-ST-001 |
| Producto | Setto, mesa de ayuda e inventario TI |
| Versión del producto | 1.0.0, prevista para el 14 de mayo de 2027 |
| Fabricante | Nodo Tres Software S.A.S. |
| Cliente | Distribuidora Altavela S.A.S. |
| Tipo | Aplicación web responsiva y aplicación híbrida para Android |
| Función principal | Registrar, atender y medir solicitudes de soporte y controlar activos tecnológicos |
| Módulos | Acceso y usuarios, tickets, SLA, inventario, conocimiento, reportes, configuración y avisos |
| Usuarios | Solicitante, técnico y administrador |
| Capacidad | 250 usuarios activos, 25 simultáneos, 420 activos |
| Tecnología | JavaScript, React, Express y MySQL |
| Requisitos del usuario | Chrome, Edge o Firefox actualizados, o Android 10 o superior |
| Requisitos del servidor | 2 vCPU, 4 GB de memoria, 80 GB SSD y Ubuntu Server 24.04 LTS |
| Idioma | Español de Colombia |
| Seguridad | HTTPS, contraseñas con bcrypt, permisos por rol e historial |
| Copias | Diarias. RPO de 24 horas y RTO de 4 horas |
| Garantía | 12 meses |
| Documentos | Manual técnico, manual de usuario y guion de capacitación |

### 1.1 Características de calidad

La ficha usa el vocabulario de **NTC ISO 9000** sobre sistemas de gestión de la calidad: una *característica* es un rasgo que se puede distinguir y un *requisito* es una necesidad establecida.

| Característica | Requisito | Evidencia objetiva |
|---|---|---|
| Funcionalidad | 25 requisitos funcionales aprobados | Casos de prueba ejecutados |
| Rendimiento | 95 % de las consultas en 800 ms o menos | Informe de rendimiento |
| Usabilidad | 4 de 5 personas crean un ticket en 2 minutos | Acta de prueba con usuarios |
| Accesibilidad | WCAG 2.1 nivel AA | Informe de Lighthouse y revisión manual |
| Seguridad | Permisos verificados en el servidor | Pruebas por rol |
| Trazabilidad | Todo cambio con autor y fecha | Consulta al historial |
| Satisfacción del cliente | 4,2 de 5 o más | Calificación de tickets |

## 2. Registro de fuentes de información

### 2.1 Formato

| Campo | Descripción |
|---|---|
| Código | `FI-nn` |
| Nombre y tipo | Persona, documento, norma, sistema u observación |
| Responsable | Quien respalda la información |
| Fecha y medio | Cuándo y cómo se obtuvo |
| Información aportada | Resumen |
| Confiabilidad | Alta, media o baja |
| Estado de validación | Validada o por validar |
| Uso en el proyecto | Documento donde se aplicó |

### 2.2 Fuentes registradas

| Código | Fuente | Tipo | Responsable | Fecha | Confiabilidad | Estado | Uso |
|---|---|---|---|---|---|---|---|
| FI-01 | Entrevista a la coordinadora de TI | Persona | Luisa Fernanda Cárdenas | 23/11/2026 | Alta | Validada | Requisitos |
| FI-02 | Entrevista a técnico | Persona | Camilo Ospina | 24/11/2026 | Alta | Validada | Reglas y tickets |
| FI-03 | Entrevista a jefe de bodega | Persona | Yesid Barrios | 26/11/2026 | Alta | Validada | Móvil e impacto |
| FI-04 | Entrevista a asistente comercial | Persona | Paola Rentería | 27/11/2026 | Alta | Validada | Seguimiento |
| FI-05 | Encuesta a 62 empleados | Instrumento | Integrante 1 | 04/12/2026 | Media | Validada | Prioridad de funciones |
| FI-06 | Muestra de 100 solicitudes | Documento | Tecnología | 07/12/2026 | Alta | Validada | Línea base |
| FI-07 | Hojas de inventario | Documento | Tecnología | 07/12/2026 | Media | Validada | Modelo de activos |
| FI-08 | Observación en Bogotá | Observación | Integrante 3 | 03/12/2026 | Alta | Validada | Procesos |
| FI-09 | Documentación de las tecnologías | Documento | Sitios oficiales | Diciembre de 2026 | Alta | Validada | Arquitectura |
| FI-10 | Leyes colombianas | Norma | Congreso de la República | Diciembre de 2026 | Alta | Validada | Marco legal |

---

## 3. Marco legal

| Norma | Tema | Cómo se cumple |
|---|---|---|
| Ley 23 de 1982 y Decisión Andina 351 de 1993 | Derecho de autor. El software se protege como obra literaria | Cesión de derechos patrimoniales por escrito y reconocimiento de autores |
| Decreto 1360 de 1989 | Registro del soporte lógico | El registro ante la Dirección Nacional de Derecho de Autor es opcional y se recomienda |
| Ley 603 de 2000 | El informe de gestión declara el cumplimiento de derechos de autor | Se entrega el inventario de licencias de la sección 4 |
| Ley 1581 de 2012 y Decreto 1377 de 2013, compilado en el Decreto 1074 de 2015 | Protección de datos personales | Autorización, finalidad, acceso limitado y supresión |
| Ley 1273 de 2009 | Delitos informáticos | Control de acceso y uso autorizado |
| Ley 527 de 1999 | Mensajes de datos | Los registros electrónicos tienen valor probatorio |

Este resumen orienta al equipo y no reemplaza la revisión de un abogado antes de firmar el contrato.

## 4. Licenciamiento

### 4.1 Tipos de licencia

| Tipo | Qué permite | Qué exige | Ejemplo en el proyecto |
|---|---|---|---|
| Permisiva (MIT, ISC, BSD, Apache 2.0) | Usar, cambiar y vender | Conservar el aviso de autoría | React, Express |
| Con reciprocidad (GPL) | Usar y cambiar | Si se **distribuye** una obra derivada, entregarla con la misma licencia | MySQL, Git |
| De fuentes tipográficas (OFL) | Usar e incluir | No vender la fuente por separado | Inter |
| Propietaria gratuita | Usar según condiciones | Respetar límites | Postman, Docker Desktop |
| Propietaria de pago | Usar durante el contrato | Pagar | Ninguna |

### 4.2 Componentes incluidos en el producto

| Componente | Licencia | ¿Se puede entregar al cliente? |
|---|---|:---:|
| Node.js | MIT | Sí |
| React, React Router, React-Bootstrap, Bootstrap y Bootstrap Icons | MIT | Sí |
| Vite y Capacitor | MIT | Sí |
| Express, mysql2, Zod, jsonwebtoken, multer, helmet, cors y express-rate-limit | MIT | Sí |
| bcryptjs | BSD de 3 cláusulas | Sí |
| qrcode.react | ISC | Sí |
| Fuente Inter | OFL 1.1 | Sí |
| Caddy | Apache 2.0 | Sí |
| MySQL Community Server | GPL 2.0 | Sí. Se usa como servicio independiente y sin modificar |

### 4.3 Herramientas de trabajo

No forman parte del producto.

| Herramienta | Licencia | Condición que se vigila |
|---|---|---|
| Visual Studio Code | Propietaria gratuita de Microsoft | Ninguna para este uso |
| Git y MySQL Workbench | GPL 2.0 | Ninguna para este uso |
| GitHub | Servicio, plan gratuito | El repositorio es público: no se guardan datos reales ni secretos |
| Postman | Servicio, plan gratuito | Pensado para una persona. Las colecciones se comparten por el repositorio |
| Figma | Servicio, plan gratuito | Límite de archivos |
| Docker Desktop | Gratuito para empresas de menos de 250 empleados **y** menos de 10 millones de dólares de ingresos | Nodo Tres cumple. **Altavela no**, porque tiene 320 empleados. En su servidor se usa Docker Engine, que es Apache 2.0 |
| VirtualBox | GPL 3.0 | El paquete de extensión tiene otra licencia y no se instala |
| Android Studio | Gratuito con términos de Google | Ninguna para este uso |
| Vitest, Testing Library, Supertest, ESLint, Prettier, autocannon y concurrently | MIT | Ninguna |
| Playwright | Apache 2.0 | Ninguna |
| Ubuntu Server | Conjunto de licencias libres | Ninguna para este uso |

### 4.4 Licencia de Setto

Se entrega como **software a la medida con cesión de derechos patrimoniales** a Distribuidora Altavela S.A.S. El repositorio es público, para proteger las ramas sin costo y mostrar el trabajo del equipo, pero no es de código abierto: no tiene licencia de uso para terceros. El archivo `docs/licencias-terceros.md` se genera antes de la entrega con los avisos de autoría de cada librería.

**Por qué es adecuado:** los componentes con licencia permisiva no obligan a abrir el código. MySQL funciona como un servicio separado y no convierte a Setto en una obra derivada.

### 4.5 Costo de licencias

| Concepto | Cantidad | Valor |
|---|---:|---:|
| Licencias de desarrollo | 3 puestos | $ 0 |
| Licencias de servidor | 1 servidor | $ 0 |
| Licencias por usuario | 250 usuarios | $ 0 |
| Publicación en Google Play | No se publica. El APK se instala directamente | $ 0 |
| **Total** | | **$ 0** |

---

## 5. Comparación de proveedores

Los proveedores de esta sección son ficticios. Los valores están en COP sin IVA y sirven de referencia para diciembre de 2026.

### 5.1 Servidor virtual

| Criterio | NubeAndes Servicios Digitales | ServiRed Cloud | Hosting del Caribe |
|---|---:|---:|---:|
| Procesador | 2 vCPU | 2 vCPU | 2 vCPU |
| Memoria | 4 GB | 4 GB | 2 GB |
| Disco SSD | 80 GB | 60 GB | 50 GB |
| Transferencia mensual | 3 TB | 2 TB | 1 TB |
| Ubuntu 24.04 y acceso completo | Sí | Sí | Sí |
| Centro de datos | Bogotá | Miami | Barranquilla |
| Disponibilidad ofrecida | 99,9 % | 99,9 % | 99,5 % |
| Soporte en español | 24 horas | Horario laboral | Horario laboral |
| **Valor mensual** | **$ 96.000** | **$ 112.000** | **$ 74.000** |
| **Valor anual (12 meses)** | **$ 1.152.000** | **$ 1.344.000** | **$ 888.000** |

**Elegido: NubeAndes.** Hosting del Caribe cuesta menos, pero 2 GB de memoria no alcanzan para MySQL, API y copias a la vez. ServiRed cuesta más y ofrece menos disco.

### 5.2 Almacenamiento externo de copias

| Criterio | Archivo Seguro | NubeAndes Servicios Digitales | Bóveda Digital |
|---|---:|---:|---:|
| Capacidad | 50 GB | 50 GB | 100 GB |
| Distinto al proveedor del servidor | Sí | No | Sí |
| Compatible con S3 | Sí | Sí | Sí |
| **Valor mensual** | **$ 20.000** | **$ 17.000** | **$ 34.000** |
| **Valor anual** | **$ 240.000** | **$ 204.000** | **$ 408.000** |

**Elegido: Archivo Seguro.** Una copia en el mismo proveedor del servidor se pierde si falla ese proveedor.

### 5.3 Servidor físico (opción 2)

| Criterio | Tecnosuministros del Centro | Servidores y Redes JR | Compudepot |
|---|---:|---:|---:|
| Procesador | 6 núcleos | 6 núcleos | 4 núcleos |
| Memoria | 32 GB | 16 GB | 16 GB |
| Discos en espejo | 2 × 1 TB SSD | 2 × 1 TB SSD | 2 × 2 TB HDD |
| Garantía en sitio | 3 años | 1 año | 1 año |
| Entrega | 20 días | 15 días | 8 días |
| Cantidad | 1 | 1 | 1 |
| **Valor** | **$ 14.800.000** | **$ 13.200.000** | **$ 9.900.000** |

**Elegido para cotizar: Tecnosuministros del Centro**, por memoria y garantía de 3 años.

### 5.4 Etiquetas QR

| Criterio | Etiquetas Andinas | Rótulos Express |
|---|---:|---:|
| Material | Poliéster con adhesivo industrial | Papel plastificado |
| Medida | 50 × 30 mm | 50 × 30 mm |
| Duración en bodega | 5 años | 1 año |
| Cantidad | 500 | 500 |
| Valor unitario | $ 600 | $ 380 |
| **Valor total** | **$ 300.000** | **$ 190.000** |

**Elegido: Etiquetas Andinas**, porque la mitad de los activos está en ambientes con polvo y roce.

---

## 6. Presupuesto comparado de hardware y software

### 6.1 Hardware

| Concepto | Opción 1: nube | Opción 2: servidor propio |
|---|---:|---:|
| Servidor | $ 1.152.000 al año, en alquiler | $ 14.800.000 |
| Protección eléctrica | Incluida | $ 2.400.000 |
| Medio para copias | $ 240.000 al año | $ 650.000 |
| Conectividad y energía | Incluidas | $ 1.920.000 al año |
| Etiquetas | $ 300.000 | $ 300.000 |
| Equipos de desarrollo | $ 0, propios del equipo | $ 0, propios del equipo |
| **Subtotal del primer año** | **$ 1.692.000** | **$ 20.070.000** |

### 6.2 Software y servicios

| Concepto | Opción 1: nube | Opción 2: servidor propio |
|---|---:|---:|
| Desarrollo a la medida, 900 horas | $ 34.500.000 | $ 34.500.000 |
| Licencias | $ 0 | $ 0 |
| Instalación del servidor | Incluida | $ 1.800.000 |
| Dominio | $ 90.000 | $ 90.000 |
| Certificado HTTPS | $ 0 | $ 0 |
| Contingencia | $ 3.450.000 | $ 3.450.000 |
| **Subtotal del primer año** | **$ 38.040.000** | **$ 39.840.000** |

### 6.3 Total

| Concepto | Opción 1 | Opción 2 |
|---|---:|---:|
| Hardware | $ 1.692.000 | $ 20.070.000 |
| Software y servicios | $ 38.040.000 | $ 39.840.000 |
| **Subtotal** | **$ 39.732.000** | **$ 59.910.000** |
| IVA 19 % | $ 7.549.080 | $ 11.382.900 |
| **Total** | **$ 47.281.080** | **$ 71.292.900** |

Los totales coinciden con la [Propuesta técnica y económica](04-propuesta-tecnica-economica.md).

### 6.4 Costo de los equipos de desarrollo

Los integrantes usan computadores propios. Para referencia, estos serían los costos si hubiera que comprarlos:

| Equipo | Cantidad | Valor unitario | Valor total |
|---|---:|---:|---:|
| Portátil de 4 núcleos y 8 GB | 3 | $ 2.200.000 | $ 6.600.000 |
| Portátil de 6 núcleos y 16 GB | 3 | $ 3.400.000 | $ 10.200.000 |

No hacen parte de la propuesta.

## 7. Conclusión

La solución usa solo componentes sin costo de licencia y con condiciones compatibles con la entrega del código al cliente. El gasto recurrente es de $ 1.482.000 al año sin IVA, dentro del límite de $ 1.500.000 establecido en las restricciones.
