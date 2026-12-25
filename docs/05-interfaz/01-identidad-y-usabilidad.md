# Identidad visual, usabilidad y accesibilidad

> Setto · Versión 1.0 · 24 de diciembre de 2026

## 1. Marca

**Distribuidora Altavela S.A.S.** usa azul, verde y ámbar en su papelería y vehículos. **Setto** es un producto interno de la empresa y adopta la misma paleta, para que se reconozca como propio.

| Elemento | Altavela | Setto |
|---|---|---|
| Concepto del logo | Una vela de barco formada por dos tejados superpuestos: distribución y hogar | Una burbuja de conversación apoyada en una línea recta, con un visto en el centro: la solicitud llega, se ordena y se resuelve |
| Construcción | Tejado izquierdo azul y derecho verde | Burbuja azul, línea verde y visto ámbar |
| Texto | ALTAVELA en mayúsculas, peso 700 | Setto, solo con la S en mayúscula, peso 700 |
| Frase | Cerca de cada ferretería | Pide, sigue y resuelve |
| Uso mínimo | 24 mm impreso, 96 px en pantalla | 32 px solo el ícono, 120 px con texto |

**Usos incorrectos:** deformarlo, cambiar sus colores, ponerlo sobre fotografías o agregarle sombras. Sobre fondo azul se usa la versión blanca.

**Nodo Tres Software S.A.S.** usa en sus documentos un ícono de tres círculos unidos en triángulo, en azul sobre blanco.

### 1.1 Voz

| Sí | No |
|---|---|
| Cercana y directa: "Recibimos tu solicitud" | "Su requerimiento ha sido procesado" |
| Dice qué hacer: "Escribe los 10 dígitos" | "Formato inválido" |
| Sin culpar: "No encontramos este ticket" | "Usted ingresó un código erróneo" |

Se tutea siempre.

---

## 2. Color

### 2.1 Tres colores principales

| Nombre | Hexadecimal | Uso | Contraste |
|---|---|---|---|
| **Azul Altavela** | `#1E3A5F` | Barra superior, menú, títulos y botón principal | 11,50 con texto blanco |
| **Verde Taller** | `#0F766E` | Enlaces, selección, foco y acciones positivas | 5,47 con texto blanco |
| **Ámbar Señal** | `#F59E0B` | Avisos y detalles que piden atención | 6,83 con texto `#1F2937` |

Sobre ámbar **nunca** va texto blanco, porque su contraste es de 2,15.

**Proporción:** 70 % neutros, 20 % azul, 8 % verde y 2 % ámbar.

### 2.2 Neutros

| Nombre | Hexadecimal | Uso |
|---|---|---|
| Tinta | `#1F2937` | Texto principal |
| Gris texto | `#475569` | Texto secundario |
| Gris borde | `#64748B` | Bordes de campos |
| Gris línea | `#CBD5E1` | Separadores decorativos |
| Fondo | `#F8FAFC` | Fondo de la aplicación |
| Blanco | `#FFFFFF` | Tarjetas y formularios |

### 2.3 Colores de significado

No son parte de la marca. Solo comunican estados.

| Significado | Fondo sólido | Texto | Uso |
|---|---|---|---|
| Éxito | `#15803D` | Blanco | En tiempo, cumplido, publicado |
| Error | `#B91C1C` | Blanco | Vencido, incumplido, errores |
| Advertencia | `#FEF3C7` | `#92400E` | Por vencer |
| Información | `#1D4ED8` | Blanco | Mensajes informativos |
| Neutro | `#475569` | Blanco | En pausa, cancelado, borrador |

### 2.4 Color por estado

| Ticket | Color | Activo | Color |
|---|---|---|---|
| Abierto | Información | Disponible | Éxito |
| Asignado | Azul Altavela | Asignado | Azul Altavela |
| En proceso | Verde Taller | En reparación | Advertencia |
| En espera | Advertencia | Dado de baja | Neutro |
| Resuelto | Éxito | | |
| Cerrado y cancelado | Neutro | | |

| Prioridad | Color | Ícono |
|---|---|---|
| Crítica | Error | Doble flecha arriba |
| Alta | Advertencia | Flecha arriba |
| Media | Información | Guion |
| Baja | Neutro | Flecha abajo |

El tema claro es el único de esta versión.

---

## 3. Tipografía

**Inter**, incluida en la aplicación. Alternativas del sistema: Segoe UI, Roboto y sans-serif.

| Estilo | Tamaño | Peso | Uso |
|---|---|---|---|
| Título 1 | 28 px (24 en móvil) | 700 | Uno por pantalla |
| Título 2 | 20 px | 600 | Secciones |
| Título 3 | 16 px | 600 | Tarjetas |
| Texto | 16 px | 400 | General |
| Texto pequeño | 14 px | 400 | Ayudas y tablas |
| Código | 14 px, ancho fijo | 500 | `TK-000123`, `ALT-PTL-0002` |

Ningún texto mide menos de 14 px. Interlineado de 1,5.

## 4. Espacios y formas

| Elemento | Medida |
|---|---|
| Unidad base | 8 px. Se usan 4, 8, 16, 24 y 32 |
| Bordes redondeados | 8 px en tarjetas y campos |
| Altura de botones y campos | 44 px |
| Ancho máximo de lectura | 720 px en formularios y artículos |
| Menú lateral | 240 px |
| Sombra | Una sola, suave, en tarjetas y ventanas |

---

## 5. Reglas de usabilidad

| Regla | Aplicación en Setto |
|---|---|
| Mostrar qué está pasando | Indicador de carga después de 300 ms y confirmación al guardar |
| Hablar como el usuario | "¿Puedes seguir trabajando?" y no "Urgencia" |
| Permitir arrepentirse | Botón "Cancelar" siempre visible. Aviso si hay cambios sin guardar |
| Ser consistente | La acción principal siempre está a la derecha en escritorio y abajo en móvil |
| Prevenir errores | Solo se ofrecen acciones posibles. Las definitivas piden confirmación |
| Reconocer antes que recordar | Filtros visibles y equipos en una lista |
| Atajos para expertos | "Tomar ticket" desde la lista |
| Mostrar lo necesario | Máximo 6 columnas por tabla |
| Ayudar a corregir | El error aparece junto al campo y conserva lo escrito |
| Ofrecer ayuda | Texto de apoyo bajo los campos que lo requieren |

## 6. Reglas de accesibilidad (WCAG 2.1 nivel AA)

| Regla | Cómo se cumple |
|---|---|
| Contraste | 4,5 a 1 en textos y 3 a 1 en bordes e íconos |
| Teclado | Todo se alcanza con Tab, en orden lógico, con foco verde de 3 px |
| Etiquetas | Cada campo tiene etiqueta visible. El texto de ejemplo no la reemplaza |
| Color | Siempre acompañado de texto o ícono |
| Imágenes | Texto alternativo. Vacío si es decorativa |
| Estructura | Un título 1 por pantalla y encabezados en orden |
| Lectores de pantalla | Errores y confirmaciones se anuncian con `aria-live` |
| Ventanas | Atrapan el foco, cierran con Escape y lo devuelven al origen |
| Tamaño táctil | Mínimo 44 × 44 px |
| Ampliación | Funciona al 200 % sin perder contenido |
| Idioma | La página declara `es-CO` |
| Movimiento | Se respeta la preferencia de reducir animaciones |

## 7. Diseño responsivo

Se diseña primero para el celular.

| Ancho | Dispositivo | Cambios |
|---|---|---|
| 360 a 767 px | Celular | Barra inferior, tarjetas en lugar de tablas, una columna, ventanas a pantalla completa |
| 768 a 991 px | Tableta | Barra inferior, tablas con 4 columnas y dos columnas en formularios |
| 992 px o más | Computador | Menú lateral, tablas completas, y detalle con panel derecho |

Son los puntos de corte `md` y `lg` de Bootstrap.

### 7.1 Diferencias por tipo de aplicación

| Aspecto | Web en computador | Aplicación en el celular |
|---|---|---|
| Entrada | Teclado y ratón | Tacto y cámara |
| Navegación | Menú lateral siempre visible | Barra inferior al alcance del pulgar |
| Datos | Varias columnas a la vez | Lo esencial, y el resto al tocar |
| Conexión | Estable | Puede fallar: se conserva lo escrito y se ofrece reintentar |
| Uso típico | Atender y administrar | Reportar y consultar en sitio |

Setto es una aplicación **híbrida**: el mismo código funciona en web y Android. Una nativa tendría mejor acceso al dispositivo, pero exigiría otro lenguaje y otro equipo, sin beneficio para estas funciones.

## 8. Mensajes

| Situación | Mensaje |
|---|---|
| Guardado | Listo, guardamos los cambios |
| Ticket creado | Recibimos tu solicitud: TK-000123. La resolveremos antes del 2 feb, 10:00 a. m. |
| Campo obligatorio | Completa este campo |
| Ingreso fallido | Correo o contraseña incorrectos |
| Cuenta pendiente | Tu cuenta espera aprobación. Te avisaremos por teléfono |
| Sin conexión | No hay conexión. Lo que escribiste sigue aquí. Reintentar |
| Sesión vencida | Tu sesión terminó. Entra de nuevo |
| Sin permiso | No tienes permiso para ver esto |
| No encontrado | No encontramos lo que buscas |
| Error inesperado | Algo falló de nuestro lado. Intenta de nuevo. Código: a1b2c3 |
| Cambio simultáneo | Alguien más actualizó este ticket. Lo recargamos para ti |

## 9. Aplicación en Bootstrap

Los colores se cambian con las variables CSS de Bootstrap en un único archivo, `estilos/tema.css`. No se escriben colores hexadecimales en los componentes.

| Variable de Bootstrap | Valor |
|---|---|
| `--bs-primary` | `#1E3A5F` |
| `--bs-success` | `#15803D` |
| `--bs-danger` | `#B91C1C` |
| `--bs-warning` | `#F59E0B` |
| `--bs-info` | `#1D4ED8` |
| `--bs-secondary` | `#475569` |
| `--bs-link-color` | `#0F766E` |
| `--bs-body-bg` | `#F8FAFC` |
| `--bs-body-color` | `#1F2937` |
| `--bs-body-font-family` | `Inter` y alternativas |

Cambiar `--bs-primary` no modifica los botones de Bootstrap 5.3, porque cada botón tiene sus propias variables, como `--bs-btn-bg`. Por eso `tema.css` también las define en `.btn-primary`.
