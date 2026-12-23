# Guía de estilo (sistema de diseño)

Guía para mantener la misma línea en la web, las presentaciones, los anuncios y las ilustraciones de Tatiana Sánchez Gómez.

Todos los valores salen del CSS real de `index.html` y `caso-facturas.html`. Si cambia el CSS, hay que actualizar este documento.

La web usa una sola versión, la azul pastel.

---

## 1. Estilo de la web (`index.html` y `caso-facturas.html`)

### Paleta

| Color | Hex | Uso |
|---|---|---|
| Fondo | `#f3f9fd` | Fondo de la página, con una cuadrícula de líneas `rgba(79, 144, 198, 0.07)` de 44 × 44 px |
| Blanco | `#ffffff` | Tarjetas, marco del vídeo, botón secundario |
| Azul claro | `#dceefb` | Variable reservada para fondos suaves |
| Chip | `#dceef9` | Fondo de los chips y de los iconos pequeños |
| Texto de chip | `#2d5f8a` | Texto de chips, enlaces «Ver casos →», iconos de línea |
| Acento | `#4f90c6` | Parte destacada del titular, etiquetas de tipo de proyecto, iconos de proyecto, botón de la barra superior |
| Botón | `#3f7fb3` | Fondo del botón principal y del botón de play |
| Botón al pasar el ratón | `#336b9a` | Botón principal y play al pasar el ratón |
| Azul marino | `#15304f` | Texto principal, barra superior y pie |
| Azul marino 2 | `#1d3f66` | Nombres de las herramientas |
| Texto suave | `#526a80` | Párrafos y texto secundario |
| Línea | `#d9e7f3` | Bordes de tarjetas y campos |
| Notas | `#6b8198` | Notas pequeñas y huecos de datos |
| Texto de la barra superior | `#eaf3fb`, enlaces al 75 % (`rgba(234, 243, 251, 0.75)`) | Navegación |
| Detalle de la marca | `#8fc3ea` | El punto de «Tatiana.» |
| Subtítulo de la marca | `#b9cfe3` | Línea pequeña bajo el nombre |
| Texto del pie | `#c5d7e8` | Pie de página |
| Borde discontinuo | `#9dbdd8` | Huecos de foto y vídeo |
| Fondo de huecos | `#fbfdff` | Interior de los huecos de foto y vídeo |
| Caja de icono | `#e6f1fb` | Fondo de los iconos de las tarjetas de servicio |
| Chip pendiente | fondo `#eef3f7`, texto `#6b7f92`, borde `#b9c9d8` | «Power BI · en preparación», «Looker · en preparación» |
| Sección de herramientas | degradado `#dff0fa` → `#d3e9f7` | Fondo de «Herramientas» |
| Bloque de precios | degradado `#eaf5fc` → `#f6fbfe` | «Cómo trabajo y cuánto cuesta» |
| Visual de proyecto | degradado `#e8f4fc` → `#f7fbfe` | Zona de imagen de cada proyecto |

### Fondo

Degradado difuminado fijo detrás de la página, con puntitos encima. Blanco arriba a la izquierda, azul `#b8cafa` y lavanda `#d6ccf8` a la derecha, celeste `#a8dcf8` y `#94d0fa` en el lateral y abajo, lila `#bea8f6` abajo a la izquierda. Fondo base `#f6f9ff`. Puntitos `rgba(79, 120, 190, .26)` de 1,3 px cada 24 px. Sustituye a la cuadrícula de líneas de la primera versión.

### Tipografía

- **Familia:** Satoshi para todo el texto y los titulares (pesos 300, 400, 500, 700 y 900). El nombre de la cabecera usa Cabinet Grotesk 800 y el monograma «TS» usa Fraunces 500. Las tres están en la carpeta `fonts/` y se cargan desde la propia web, sin servicios externos. Satoshi y Cabinet Grotesk son de Fontshare (licencia gratuita para uso comercial) y Fraunces es de Google Fonts (licencia OFL). Si falla la carga, se usa la fuente del sistema: `-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Inter, Helvetica, Arial, sans-serif`.
- **Interlineado del texto:** 1,6. Titulares: 1,12.
- **Pesos:** 700 en titulares, marca, precios y cifras; 600 en botones, chips y etiquetas; 500 en textos de apoyo.

| Elemento | Tamaño | Peso | Espaciado de letras |
|---|---|---|---|
| Titular principal (h1) | `clamp(36px, 4.6vw, 58px)` | 700 | -0,03em |
| Título de sección (h2) | `clamp(30px, 3.6vw, 46px)` | 700 | -0,03em |
| Título de servicio (h3) | 24 px | 700 | -0,03em |
| Título de proyecto (h3) | 22 px | 700 | -0,03em |
| Título de herramienta (h3) | 21 px | 700 | -0,03em |
| Título del bloque de precios | 28 px | 700 | -0,03em |
| Precio de fase | 24 px | 700 | normal |
| Cifra «De 5 horas a 1» | 34 px | 700 | -0,03em |
| Entradilla de sección | 18 px | normal | normal |
| Texto del hero | 18 px | normal | normal |
| Botón | 16 px | 600 | normal |
| Texto de proyecto | 15,5 px | normal | normal |
| Navegación | 15 px | normal | normal |
| Nota | 14 px | normal | normal |
| Chip | 11,5 px, mayúsculas | 600 | 0,06em |
| Etiqueta de tipo de proyecto | 12 px, mayúsculas | 700 | 0,12em |
| Marca «Tatiana.» | 26 px (22 px en móvil) | 700 | -0,04em |

### Marca de la cabecera

Monograma «TS» en un círculo de 48 px con borde `#8fc3ea` (Fraunces 500, 19 px), y a su lado «Tatiana Sánchez Gómez» en Cabinet Grotesk 800, 19 px, blanco. Debajo, «Analista financiera · Automatización» en Satoshi 500, 12 px, `#b9cfe3`. En pantallas de hasta 960 px se oculta la línea de rol; en móvil (hasta 620 px) el nombre se acorta a «Tatiana Sánchez» y el círculo baja a 38 px. El nombre completo, con Gabriela, está en el título de la pestaña, la etiqueta del titular y el pie.

### Retícula y espaciados

- Contenedor: ancho máximo 1140 px, márgenes laterales de 32 px (20 px en móvil).
- Secciones: 96 px arriba y abajo (64 px en móvil). Hero: 84 px arriba y 96 px abajo.
- Hero: dos columnas 1,08fr / 0,92fr con 56 px de separación.
- Servicios: 2 columnas, separación 24 px. Proyectos: 3 columnas, separación 24 px. Herramientas: 3 columnas, separación 22 px. Power BI y Looker: 2 columnas.
- Cabecera de sección: ancho máximo 720 px, centrada, 48 px de margen inferior.
- Puntos de corte: 960 px (una columna, se ocultan las pestañas) y 620 px (móvil).

### Radios y sombras

- Tarjetas: 24 px. Bloque de precios y tarjeta de contacto: 28 px. Marco del vídeo: 28 px. Marco de la foto: 32 px (interior 22 px).
- Botones y chips: píldora (999 px). Caja de icono: 16 px. Icono pequeño: 9 px. Logo de herramienta: 13 px. Fases: 20 px.
- Sombra de tarjeta: `0 14px 40px -18px rgba(21, 48, 79, 0.18)`.
- Tarjeta al pasar el ratón: `0 22px 50px -20px rgba(21, 48, 79, 0.24)`.
- Botón principal: `0 10px 24px -12px rgba(63, 127, 179, 0.7)`.
- Tarjeta de contacto: `0 24px 70px -20px rgba(15, 40, 84, 0.14)`.

### Botones

| Botón | Reposo | Al pasar el ratón |
|---|---|---|
| Principal | Fondo `#3f7fb3`, texto blanco, píldora, 13 × 24 px de relleno, peso 600 | Fondo `#336b9a`, sube 2 px |
| Secundario («Hablemos») | Fondo blanco, texto `#15304f`, borde `#d9e7f3`, sin sombra | Fondo `#f2f8fd` |
| Barra superior («Reservar una llamada») | Fondo `#4f90c6`, texto blanco, 10 × 18 px, 15 px | Fondo `#5f9fd2` |
| Enlace con flecha («Ver casos →») | Texto `#2d5f8a`, peso 600 | La flecha se desplaza 4 px a la derecha |

Transición de los botones: 0,25 s, curva `ease`.

### Tarjetas

- Fondo blanco, borde 1 px `#d9e7f3`, radio 24 px, relleno 32 px (26 × 22 px en móvil), sombra de tarjeta.
- Al pasar el ratón suben 4 px y la sombra crece. Transición de 0,3 s.
- Icono en caja de 52 × 52 px, radio 16 px, fondo `#e6f1fb`.
- Tarjetas de proyecto: zona visual 16:9 con margen de 14 px y radio 16 px; contenido con relleno 24 × 28 × 28 px.
- Huecos «en preparación»: fondo blanco al 55 %, borde discontinuo `#b9cfe3`, sin sombra.
- Tarjetas de herramientas: blanco al 88 %, borde blanco al 90 %, relleno 28 px.

### Chips

- Píldora, fondo `#dceef9`, texto `#2d5f8a`, 5 × 12 px de relleno, 11,5 px, mayúsculas, peso 600, espaciado 0,06em. Separación entre chips: 8 px.
- Chip pendiente: fondo `#eef3f7`, texto `#6b7f92`, borde discontinuo `#b9c9d8`.
- Etiqueta de sección («pastilla»): píldora blanca al 75 %, borde `rgba(79, 144, 198, 0.25)`, texto `#2d5f8a`, 13 px, peso 600.

### Navegación y pestañas

- Barra fija arriba, fondo `rgba(21, 48, 79, 0.96)` con desenfoque de 14 px, altura 80 px.
- Marca «Tatiana.» a la izquierda, con el subtítulo «Facturación y papeleo · pequeños negocios».
- Enlaces: Servicios, Proyectos, Herramientas, Contacto, en 15 px, color `rgba(234, 243, 251, 0.75)`; al pasar el ratón, blanco. Separación 26 px.
- A la derecha, botón «Reservar una llamada».
- Por debajo de 960 px se ocultan los enlaces y queda solo el botón.

### Iconos

- Iconos de línea dibujados en SVG dentro del propio archivo: sin relleno, trazo `#2d5f8a`, grosor 1,8, extremos y uniones redondeados. En los proyectos, trazo `#4f90c6` y grosor 1,6. Icono del hueco de foto: trazo `#9dbdd8`, grosor 1,4.
- Logos de herramientas: 26 × 26 px dentro de un cuadro blanco de 46 × 46 px con radio 13 px.
  - De Simple Icons (incrustados en el archivo): Google Drive, Google Sheets, Make, n8n, Gemini, Claude, Odoo, SAP, Python y Figma.
  - Con iniciales en `#2d5f8a`, peso 700: Excel (XL), Power Query (PQ), Power BI (BI), SQL, Power Automate (PA), Copilot Studio (CS), M365 Agent Builder (AB), SharePoint (SP), Teams (T), Dataverse (DV) y Google Apps Script (GS).

### Marcos de foto y vídeo

- **Foto:** marco exterior de radio 32 px, fondo blanco al 55 %, borde blanco al 90 %, relleno 14 px. Interior con proporción 4 / 4,6, radio 22 px, borde discontinuo de 1,5 px `#9dbdd8`, fondo `#fbfdff`.
- **Vídeo:** proporción 16:9, ancho máximo 920 px, radio 28 px, borde discontinuo de 1,5 px `#9dbdd8`, fondo blanco. Botón de play circular de 84 px (64 px en móvil), fondo `#3f7fb3`; al pasar el ratón crece un 6 % y pasa a `#336b9a`. Texto: «Vídeo de presentación (próximamente)».

### Animaciones

- Aparición al hacer scroll con `IntersectionObserver` (umbral 0,12, margen inferior -40 px): el bloque pasa de invisible y 22 px más abajo a visible.
- Duración 0,8 s: opacidad con curva `ease`, desplazamiento con `cubic-bezier(.2,.7,.2,1)`.
- Retrasos escalonados de 0,08 s, 0,16 s y 0,24 s en tarjetas de una misma fila.
- Desplazamiento suave entre secciones (`scroll-behavior: smooth`), con 96 px de margen superior.
- Con `prefers-reduced-motion: reduce` no hay animaciones.
- El parámetro `?captura` fuerza todo visible para las capturas.

---

## 2. Ilustraciones e imagen

**Estilo recomendado**

- Suave, con mucho espacio en blanco (o marfil), formas redondeadas y colores pastel de la versión elegida.
- Fondos claros. Nada de fondos negros ni colores saturados.
- Iconos de línea fina, con extremos redondeados, dentro de cuadros o círculos del color claro de la versión.
- Formas decorativas discretas: degradados radiales muy suaves, degradado difuminado de fondo con puntitos.

**Fotos de Tatiana**

- Luz natural, fondo claro y liso, ropa sencilla.
- En la web van dentro del marco de foto de la versión elegida (proporción 4 / 4,6, esquinas redondeadas).
- No se genera una foto con IA. La aporta Tatiana.

**Capturas de demos**

- Dentro de un marco de navegador o de móvil, con esquinas redondeadas y sombra suave, sobre un fondo claro de la paleta.
- Datos de ejemplo neutros: nunca datos reales de clientes ni cifras inventadas.

**Qué evitar**

- Fotos de stock de personas sonriendo ante un portátil o dándose la mano.
- Robots, cerebros o circuitos como símbolo de IA.
- Cifras inventadas, porcentajes sin medir, número de clientes o años de experiencia.
- Testimonios falsos o logotipos de clientes que no han dado permiso.
- Mezclar las dos paletas en una misma pieza.

---

## 3. Tono de los textos

- Castellano directo y honesto. Frases cortas.
- Decir qué se hace, para quién y cuánto cuesta.
- No exagerar la experiencia. El único resultado con cifra es la tienda de Madrid: el registro de facturas de proveedores pasó de 5 horas a 1.
- Lenguaje inflado prohibido (según `RULES.md`): «soluciones innovadoras», «revolucionar», «potenciar», «transformación digital», «líder», «a medida del éxito» y promesas sin dato.
- No inventar testimonios, número de clientes, porcentajes ni años de experiencia.
- Los huecos se marcan como pendientes, sin rellenarlos con datos inventados.

---

## 4. Accesibilidad

Mínimo exigido: contraste AA, es decir, 4,5:1 para texto normal y 3:1 para texto grande (24 px o más, o 18,66 px o más en negrita). Los contrastes están calculados con la fórmula de WCAG a partir de los hex del CSS.

### Versión Azul

| Texto | Fondo | Contraste | ¿AA? |
|---|---|---|---|
| Azul marino `#15304f` | Fondo `#f3f9fd` | 12,62:1 | Sí |
| Azul marino `#15304f` | Blanco | 13,40:1 | Sí |
| Texto suave `#526a80` | Fondo `#f3f9fd` | 5,30:1 | Sí |
| Texto suave `#526a80` | Blanco | 5,63:1 | Sí |
| Texto suave `#526a80` | Tarjetas de herramientas (blanco al 88 % sobre `#d3e9f7`) | 5,47:1 | Sí |
| Texto de chip `#2d5f8a` | Chip `#dceef9` | 5,66:1 | Sí |
| Blanco | Botón `#3f7fb3` | 4,29:1 | **No** |
| Blanco | Botón al pasar el ratón `#336b9a` | 5,66:1 | Sí |
| Blanco | Botón de la barra superior `#4f90c6` | 3,42:1 | **No** |
| Blanco | Botón de la barra superior al pasar el ratón `#5f9fd2` | 2,85:1 | **No** |
| Acento `#4f90c6` (titular destacado, grande) | Fondo `#f3f9fd` | 3,22:1 | Sí, solo como texto grande |
| Acento `#4f90c6` (etiqueta de tipo de proyecto, 12 px) | Blanco | 3,42:1 | **No** |
| Notas `#6b8198` (14 px) | Blanco | 4,02:1 | **No** |
| Notas `#6b8198` | Fondo `#f3f9fd` | 3,79:1 | **No** |
| Chip pendiente `#6b7f92` | `#eef3f7` | 3,70:1 | **No** |
| Texto pequeño de logo `#7d93a8` (11 px) | Blanco | 3,18:1 | **No** |
| Enlaces de la barra superior | Barra `#15304f` | 7,40:1 | Sí |
| Texto del pie `#c5d7e8` | Pie `#15304f` | 9,10:1 | Sí |

El icono del hueco de foto en Moss `#A7B8A7` sobre `#fdfbf8` tiene 2,02:1. Es decorativo y va junto a un texto, así que no impide leer, pero no conviene usarlo para iconos con significado.

**Posibles correcciones** (no aplicadas; cambian el aspecto):

- Azul: oscurecer el botón principal a `#336b9a` o más, y el botón de la barra superior a un azul más oscuro que `#4f90c6`. Oscurecer las notas a un gris azulado cercano a `#526a80`.

---

## 5. Lista de comprobación para piezas nuevas

- [ ] Usa la paleta azul pastel de esta guía.
- [ ] Solo usa colores de la paleta de esa versión.
- [ ] Fondo claro, mucho espacio, sin fondos negros ni colores saturados.
- [ ] Tipografía, pesos y espaciados de letras de la versión elegida.
- [ ] Esquinas redondeadas y sombras suaves como las de la web.
- [ ] Botones en píldora; principal relleno, secundario con borde fino.
- [ ] Iconos de línea fina con extremos redondeados.
- [ ] Logos de herramientas de Simple Icons o con iniciales.
- [ ] Contraste AA en todos los textos (revisar la tabla de accesibilidad).
- [ ] Texto directo, sin lenguaje inflado ni promesas sin dato.
- [ ] Ninguna cifra, testimonio o cliente inventado.
- [ ] Ninguna foto de stock ni robots de IA.
- [ ] Los huecos pendientes se marcan como pendientes.
- [ ] Se lee bien en móvil.

---

## 6. Capturas de referencia

Estas capturas son de antes de cambiar el fondo al degradado con puntitos.

![Azul, parte 1: cabecera](capturas/lawrence_prev_1.png)

![Azul, parte 2: vídeo y servicios](capturas/lawrence_prev_2.png)

![Azul, parte 3: precios y proyectos](capturas/lawrence_prev_3.png)

![Azul, parte 4: proyectos y herramientas](capturas/lawrence_prev_4.png)

![Azul, parte 5: herramientas y contacto](capturas/lawrence_prev_5.png)

![Azul, cabecera en móvil](capturas/lawrence_prev_movil.png)

## Casos y «Cómo trabajo»

- **Filtros** (`.filtros button`): píldoras blancas con borde `--linea`; la activa va en `--boton` con texto blanco.
- **Tarjetas de caso**: `.proyecto` con etiqueta «CASO 01» (`.caso-num`), tipo en píldora `.caso-tipo` (azul) o `.caso-tipo.pend` (gris con borde discontinuo), título, descripción y enlace «Ver caso».
- **Huecos en preparación**: `.hueco` con borde discontinuo (Power BI y Looker juntos en `.grupo`). `.vacio` para filtros sin casos.
- **Páginas de caso**: cuatro bloques (El problema, Lo que construí, El resultado, Herramientas). El hueco de captura va con borde discontinuo y la palabra «Pendiente».
- **Cómo trabajo** (`.lienzo-metodo` + `.flujo[data-modelo]`): banda a todo el ancho de la pantalla con lienzo estilo n8n y puntitos (solo aquí). Módulos con puertos y cables curvos dibujados con JS; se activan uno a uno con autoplay, botones y clic. Modelo «Escenario»: pasos pequeños arriba y el paso activo en grande debajo; en móvil siempre tarjetas en columna.

**Fondo:** el degradado difuminado se mantiene en toda la página, pero los puntitos ya no cubren el fondo: solo aparecen en el lienzo de «Cómo trabajo» (y en las páginas de caso, que siguen igual).

> **Nota:** la sección «Herramientas» de la landing se eliminó (decisión de Tatiana). Las partes de este documento que hablan de tarjetas, logos o fondo de «Herramientas» ya no se aplican. Los enlaces de navegación son ahora Servicios, Proyectos y Contacto.
