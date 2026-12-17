# Guía de estilo (sistema de diseño)

Guía para mantener la misma línea en la web, las presentaciones, los anuncios y las ilustraciones de Tatiana Sánchez Gómez.

Todos los valores salen del CSS real de `index.html` (versión Azul) y `index_calm.html` (versión Calm Kit). Si cambia el CSS, hay que actualizar este documento.

Hay dos versiones con el mismo contenido. Hasta elegir una, cada pieza usa una sola versión: no se mezclan colores de las dos.

---

## 1. Versión Azul (`index.html`)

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

### Tipografía

- **Familia:** la del sistema: `-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Inter, Helvetica, Arial, sans-serif`. No se carga ninguna fuente externa.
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
| Secundario («Let's connect») | Fondo blanco, texto `#15304f`, borde `#d9e7f3`, sin sombra | Fondo `#f2f8fd` |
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
- Enlaces: Servicios, View my work, Herramientas, Let's connect, en 15 px, color `rgba(234, 243, 251, 0.75)`; al pasar el ratón, blanco. Separación 26 px.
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

## 2. Versión Calm Kit (`index_calm.html`)

### Paleta

| Color | Hex | Uso |
|---|---|---|
| Ivory | `#F4EFE8` | Fondo de la página y fondo de las tarjetas de fase |
| Ivory claro | `#FAF7F2` | Tarjetas, navegación, botón secundario, tarjeta de contacto |
| Sage | `#6B7F6E` | Botón principal, pestaña activa, iconos, etiquetas de sección, barras de progreso, play |
| Sage oscuro | `#55695a` | Botón principal al pasar el ratón, texto de chips, enlaces con flecha |
| Moss | `#A7B8A7` | Brillo suave del hero, icono del hueco de foto |
| Mist | `#D9E1D9` | Chips, cajas de icono, pestaña al pasar el ratón, aviso, fondo de herramientas |
| Sand | `#C9BDAF` | Bordes cálidos, bordes discontinuos de huecos, borde del botón secundario |
| Texto | `#1F2A22` | Texto principal |
| Texto suave | `#5F6B61` | Párrafos y texto secundario |
| Notas | `#6f7a70` | Notas pequeñas y huecos de datos |
| Chip pendiente | `#7d7568` | «en preparación» |
| Texto pequeño de logo | `#7d877e` | «en demos», «consulta», «básico» |
| Fondo de huecos | `#fdfbf8` | Interior de los huecos de foto y vídeo |
| Pie | fondo `#2b3a2f`, texto `#cfd8cf` | Pie de página |
| Herramientas | degradado `#e3e9e2` → `#D9E1D9` | Fondo de «Herramientas» |
| Visual de proyecto | degradado `#D9E1D9` → `#e9eee8` | Zona de imagen de cada proyecto |

### Tipografía

- **Familia:** Inter (Google Fonts), con pesos 300, 400, 500 y 600, y la del sistema como alternativa.
- **Interlineado del texto:** 1,65. Titulares: 1,15.
- **Pesos:** 300 en titulares y párrafos; 400 en títulos de tarjeta y marca; 500 en botones, chips, navegación y etiquetas.

| Elemento | Tamaño | Peso | Espaciado de letras |
|---|---|---|---|
| Titular principal (h1) | `clamp(32px, 4vw, 52px)` | 300 (parte destacada 400) | 0,045em (0,02em en móvil) |
| Título de sección (h2) | `clamp(30px, 3.4vw, 44px)` | 300 | 0,01em |
| Título de servicio (h3) | 24 px | 400 | -0,01em |
| Título de proyecto (h3) | 22 px | 400 | -0,01em |
| Título de herramienta (h3) | 21 px | 400 | -0,01em |
| Título del bloque de precios | 28 px | 300 | -0,01em |
| Precio de fase | 24 px | 400 | -0,01em |
| Cifra «De 5 horas a 1» | 34 px | 300 | -0,01em |
| Entradilla de sección | 17 px | 300 | normal |
| Texto del hero | 17 px | 300 | normal |
| Botón | 15 px | 500 | normal |
| Navegación | 14 px | 500 | normal |
| Etiqueta de sección numerada | 12 px, mayúsculas | 500 | 0,28em |
| Chip | 11,5 px, mayúsculas | 500 | 0,08em |
| Etiqueta de tipo de proyecto | 11,5 px, mayúsculas | 500 | 0,22em |
| Número de fase | 11,5 px, mayúsculas | 500 | 0,24em |
| Marca «TATIANA / SÁNCHEZ» | 20 px, mayúsculas (17 px en móvil) | 400 | 0,22em |

### Retícula y espaciados

- Contenedor: ancho máximo 1140 px, márgenes laterales de 32 px (20 px en móvil).
- Secciones: 92 px arriba y abajo (64 px en móvil). Hero: 72 px arriba y 88 px abajo.
- Hero: dos columnas 1,1fr / 0,9fr con 56 px de separación.
- Servicios: 2 columnas. Proyectos: 3 columnas. Herramientas: 3 columnas. Separación 24 px (22 px en herramientas).
- Cabecera de sección: ancho máximo 720 px, centrada, 48 px de margen inferior.
- Puntos de corte: 1040 px (una columna, se ocultan las pestañas) y 620 px (móvil).

### Radios y sombras

- Tarjetas: 24 px. Bloque de precios y marco del vídeo: 28 px. Marco de la foto y tarjeta de contacto: 32 px. Interior de la foto: 22 px.
- Botones, chips, navegación y etiquetas pequeñas: píldora (999 px). Caja de icono: 18 px. Logo: 14 px. Visual de proyecto: 18 px. Fases: 20 px.
- Sombra suave tipo neumórfico ligero: `0 18px 44px -22px rgba(60, 72, 60, 0.28), 0 2px 6px rgba(255, 255, 255, 0.6) inset`.
- Tarjeta al pasar el ratón: `0 26px 54px -24px rgba(60, 72, 60, 0.34)`.
- Botón principal: `0 14px 30px -18px rgba(85, 105, 90, 0.8)`.
- Bordes: finos, casi invisibles, `rgba(201, 189, 175, 0.32)` a `0.45`.

### Botones

| Botón | Reposo | Al pasar el ratón |
|---|---|---|
| Principal | Píldora Sage `#6B7F6E`, texto blanco, 14 × 26 px de relleno, 15 px, peso 500, flecha → | Fondo Sage oscuro `#55695a`, sube 2 px, la flecha se desplaza 3 px |
| Secundario («Let's connect») | Píldora Ivory claro `#FAF7F2`, borde fino Sand `#C9BDAF`, texto `#1F2A22` | Fondo Mist `#D9E1D9` |
| «Reservar una llamada» de la navegación | Transparente, borde Sand, texto `#1F2A22` | Fondo Mist |
| Enlace con flecha | Texto Sage oscuro, 15 px, peso 500 | La flecha se desplaza 4 px |

Transición de los botones: 0,3 s, curva `ease`.

### Tarjetas

- Fondo Ivory claro `#FAF7F2`, borde 1 px `rgba(201, 189, 175, 0.32)`, radio 24 px, relleno 32 px, sombra suave.
- Al pasar el ratón suben 4 px. Transición de 0,35 s.
- Icono en caja de 52 × 52 px, radio 18 px, fondo Mist.
- Huecos «en preparación»: fondo Ivory claro al 50 %, borde discontinuo Sand, sin sombra.
- Fases: fondo Ivory, con una barra de progreso de 6 px en Mist rellena de Sage (33 %, 66 % y 100 %).

### Chips

- Píldora, fondo Mist `#D9E1D9`, texto Sage oscuro `#55695a`, 5 × 12 px, 11,5 px, mayúsculas, peso 500, espaciado 0,08em.
- Chip pendiente: sin fondo, texto `#7d7568`, borde discontinuo Sand.
- Etiqueta de sección: sin fondo, mayúsculas, Sage, 12 px, espaciado 0,28em, con numeración («01. EN QUÉ AYUDO»).

### Navegación y pestañas

- Barra fija arriba, sobre un degradado de Ivory que se desvanece.
- Marca «TATIANA / SÁNCHEZ» en mayúsculas espaciadas, con la barra en Sage.
- Pestañas segmentadas dentro de una píldora Ivory claro con borde Sand al 45 %.
- Cada pestaña lleva un icono de línea de 15 px. En reposo, texto `#5F6B61`; al pasar el ratón, fondo Mist y texto `#1F2A22`.
- Pestaña activa (la de la sección visible): fondo Sage y texto blanco.
- Al final, «Reservar una llamada» como botón secundario.

### Iconos

- Iconos de línea en SVG dentro del archivo: sin relleno, trazo Sage `#6B7F6E`, grosor 1,6 en tarjetas, 1,8 en pestañas, 1,7 en contacto y 1,5 en proyectos; extremos y uniones redondeados. Icono del hueco de foto: trazo Moss, grosor 1,3.
- Logos de herramientas: los mismos que en la versión Azul (Simple Icons o iniciales), en cuadros blancos de 46 × 46 px con radio 14 px. Iniciales en Sage oscuro, peso 500.

### Marcos de foto y vídeo

- **Foto:** marco exterior Ivory claro, borde Sand al 35 %, radio 32 px, relleno 14 px. Interior 4 / 4,6, radio 22 px, borde discontinuo de 1,5 px Sand, fondo `#fdfbf8`.
- **Vídeo:** 16:9, ancho máximo 920 px, radio 28 px, borde discontinuo de 1,5 px Sand, fondo Ivory claro. Play circular de 82 px (64 px en móvil), fondo Sage; al pasar el ratón crece un 5 % y pasa a Sage oscuro.

### Animaciones

- Aparición al hacer scroll con `IntersectionObserver`, igual que en la versión Azul, pero con duración de 0,9 s (opacidad `ease`, desplazamiento `cubic-bezier(.2,.7,.2,1)`).
- Retrasos escalonados de 0,08 s, 0,16 s y 0,24 s.
- Pestañas y botones: transiciones de 0,3 s.
- Desplazamiento suave, con 110 px de margen superior.
- Con `prefers-reduced-motion: reduce` no hay animaciones.

### Aviso

- Cuando se pulsa «Reservar una llamada», aparece un aviso en píldora Mist con un check redondo Sage: «El enlace para reservar todavía no está conectado. Esto es un prototipo.»

---

## 3. Ilustraciones e imagen

**Estilo recomendado**

- Suave, con mucho espacio en blanco (o marfil), formas redondeadas y colores pastel de la versión elegida.
- Fondos claros. Nada de fondos negros ni colores saturados.
- Iconos de línea fina, con extremos redondeados, dentro de cuadros o círculos del color claro de la versión.
- Formas decorativas discretas: degradados radiales muy suaves, cuadrícula tenue (Azul) o círculos difuminados (Calm).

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

## 4. Tono de los textos

- Castellano directo y honesto. Frases cortas.
- Decir qué se hace, para quién y cuánto cuesta.
- No exagerar la experiencia. El único resultado con cifra es la tienda de Madrid: el registro de facturas de proveedores pasó de 5 horas a 1.
- Lenguaje inflado prohibido (según `RULES.md`): «soluciones innovadoras», «revolucionar», «potenciar», «transformación digital», «líder», «a medida del éxito» y promesas sin dato.
- No inventar testimonios, número de clientes, porcentajes ni años de experiencia.
- Los huecos se marcan como pendientes, sin rellenarlos con datos inventados.

---

## 5. Accesibilidad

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

### Versión Calm Kit

| Texto | Fondo | Contraste | ¿AA? |
|---|---|---|---|
| Texto `#1F2A22` | Ivory `#F4EFE8` | 13,00:1 | Sí |
| Texto `#1F2A22` | Ivory claro `#FAF7F2` | 13,91:1 | Sí |
| Texto suave `#5F6B61` | Ivory `#F4EFE8` | 4,88:1 | Sí |
| Texto suave `#5F6B61` | Ivory claro `#FAF7F2` | 5,22:1 | Sí |
| Blanco | Botón Sage `#6B7F6E` | 4,30:1 | **No** |
| Blanco | Botón al pasar el ratón `#55695a` | 5,91:1 | Sí |
| Blanco | Pestaña activa Sage `#6B7F6E` | 4,30:1 | **No** |
| Etiqueta de sección Sage `#6B7F6E` (12 px) | Ivory `#F4EFE8` | 3,76:1 | **No** |
| Etiqueta de tipo de proyecto Sage `#6B7F6E` (11,5 px) | Ivory claro `#FAF7F2` | 4,02:1 | **No** |
| Texto de chip `#55695a` | Mist `#D9E1D9` | 4,42:1 | **No**, por poco |
| Chip pendiente `#7d7568` | Ivory claro `#FAF7F2` | 4,26:1 | **No** |
| Notas `#6f7a70` (14 px) | Ivory claro `#FAF7F2` | 4,19:1 | **No** |
| Notas `#6f7a70` | Ivory `#F4EFE8` | 3,91:1 | **No** |
| Texto pequeño de logo `#7d877e` (11 px) | Blanco | 3,72:1 | **No** |
| Texto del pie `#cfd8cf` | Pie `#2b3a2f` | 8,22:1 | Sí |

El icono del hueco de foto en Moss `#A7B8A7` sobre `#fdfbf8` tiene 2,02:1. Es decorativo y va junto a un texto, así que no impide leer, pero no conviene usarlo para iconos con significado.

**Posibles correcciones** (no aplicadas; cambian el aspecto):

- Azul: oscurecer el botón principal a `#336b9a` o más, y el botón de la barra superior a un azul más oscuro que `#4f90c6`. Oscurecer las notas a un gris azulado cercano a `#526a80`.
- Calm: usar Sage oscuro `#55695a` en botones, pestaña activa y etiquetas pequeñas. Oscurecer las notas a un gris verdoso cercano a `#5F6B61`.

---

## 6. Lista de comprobación para piezas nuevas

- [ ] Usa una sola versión (Azul o Calm Kit), sin mezclar paletas.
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

## 7. Capturas de referencia

### Versión Azul

![Azul, parte 1: cabecera](capturas/lawrence_prev_1.png)

![Azul, parte 2: vídeo y servicios](capturas/lawrence_prev_2.png)

![Azul, parte 3: precios y proyectos](capturas/lawrence_prev_3.png)

![Azul, parte 4: proyectos y herramientas](capturas/lawrence_prev_4.png)

![Azul, parte 5: herramientas y Let's connect](capturas/lawrence_prev_5.png)

![Azul, cabecera en móvil](capturas/lawrence_prev_movil.png)

### Versión Calm Kit

![Calm Kit, parte 1: cabecera](capturas/calm_prev_1.png)

![Calm Kit, parte 2: vídeo y servicios](capturas/calm_prev_2.png)

![Calm Kit, parte 3: precios y proyectos](capturas/calm_prev_3.png)

![Calm Kit, parte 4: proyectos y herramientas](capturas/calm_prev_4.png)

![Calm Kit, parte 5: herramientas y Let's connect](capturas/calm_prev_5.png)

![Calm Kit, cabecera en móvil](capturas/calm_prev_movil.png)
