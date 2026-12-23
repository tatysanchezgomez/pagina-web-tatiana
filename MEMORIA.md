# Memoria del proyecto

Landing freelance de Tatiana Sánchez Gómez.

Este documento explica qué es el proyecto, qué ofrece Tatiana, cómo trabaja y en qué punto está la web.

## Quién es

Soy Tatiana Sánchez Gómez y vivo en Madrid.

Llevo más de 8 años en finanzas: facturación, contabilidad, provisiones, cierre mensual y control de gestión. En los últimos años me he centrado en automatizar procesos financieros con herramientas de Microsoft (Power Automate, Power Query, Copilot Studio) y con Make e IA.

- **Trabajo actual:** analista de datos financieros en NTT DATA Europe & Latam, desde julio de 2025.
- **En paralelo:** consultora freelance de automatización de procesos para pequeños negocios.
- **Horario:** trabajo en NTT DATA de 9 a 18, así que el freelance va por las tardes. Las llamadas con clientes son a partir de las 18:30.

No exagero mi experiencia. Donde falta un dato, lo dejo marcado como pendiente.

## Qué ofrezco

Procesos más claros en tu negocio, menos horas perdidas.

Servicios:

1. **Facturación automatizada:** que las facturas se registren y se ordenen sin copiar los datos a mano.
2. **Presupuestos:** preparar presupuestos sin repetir a mano los mismos datos.
3. **Papeleo administrativo:** registro de facturas de proveedores y tareas administrativas que se repiten cada semana.
4. **Informes y datos:** en preparación. Power BI y Looker todavía no tienen un proyecto que enseñar.

## Para quién

Para pequeños negocios que llevan el papeleo a mano: facturas, presupuestos y administración. Por ejemplo, tiendas y comercios locales que apuntan o registran las cosas a mano y dedican horas cada semana a tareas repetitivas.

## Método de trabajo

Lo explico en cuatro pasos, en lenguaje normal:

1. **Mapear el negocio.** Miro cómo se hacen hoy las facturas, los presupuestos y el papeleo: quién lo hace, con qué herramientas y cuánto tiempo lleva.
2. **Encontrar dónde se pierde dinero.** Busco las tareas que más horas cuestan, los errores y los retrasos.
3. **Ponerle precio.** Calculo cuánto cuesta cada pérdida en euros al mes, con las horas y los datos del propio negocio.
4. **Atacar primero la pérdida más grande.** Empiezo por la tarea que más cuesta, no por la más vistosa.

Primero se mapea el proceso y después se automatiza, porque automatizar el desorden solo lo acelera. Prefiero soluciones sencillas y baratas de mantener, aprovechando las herramientas que el cliente ya tiene.

## Tres fases

| Fase | Qué es | Precio |
|---|---|---|
| 1. Piloto | Un piloto acotado, de una semana, sobre la tarea administrativa que más horas cuesta | 2.000 € (nunca gratis) |
| 2. Proyecto completo | Si el piloto funciona, se extiende a la facturación, los presupuestos y el papeleo. El precio se define con lo que se haya medido en el piloto | Se define después del piloto |
| 3. Cuota mensual | Mantenimiento y seguimiento del sistema cuando ya está funcionando | 300–800 €/mes |

Las entregas son en una semana, con plantillas y demos reutilizables.

## Casos

- **Registro de facturas de proveedores de una tienda en Madrid: de 5 horas a 1.** Es el único caso con un resultado medido en cifras. Las facturas llegan, se ordenan, se leen, se revisan y pasan al sistema del negocio.
- **Negocio de chuches y bebidas automatizado.** Agente de pedidos por WhatsApp para un local de chuches y bebidas. El pedido se prepara a partir del mensaje y se confirma antes de enviarlo al proveedor. No hay un resultado en horas o en euros medido para este proyecto.
  - *Nota:* confirmado por Tatiana: es la misma tienda (Tienda Mundo Azucarado). La web aún los presenta como dos proyectos.
- **La aplicación creada.** Está en la lista de proyectos, pero falta el detalle de qué hace. No se describen funciones ni resultados que no estén confirmados.
- **Power BI y Looker.** En preparación. Todavía no hay proyectos que enseñar.

## La web

**Objetivo:** que un pequeño negocio entienda qué hago, vea el caso real y reserve una llamada por la tarde.

**Secciones, en orden:**

1. Navegación fija: Servicios, Proyectos, Contacto y el botón «Reservar una llamada».
2. Cabecera: nombre, titular, botones «Ver mis proyectos» y «Hablemos», y el hueco para la foto. Se quitaron los chips de Facturación, Presupuestos, Papeleo y Entregas en una semana.
3. Vídeo de presentación (hueco).
4. Servicios («En qué ayudo»): cuatro tarjetas con etiquetas, y debajo las tres fases con sus precios.
5. Proyectos («Mis proyectos», estilo Carmie Evangelista): filtros Todos, Automatización / IA y flujos, Visualización de datos, Reporting, Excel; y tarjetas numeradas Caso 01 («De la factura en papel a Odoo», sin cifras en la tarjeta; las cifras de 5 h a 1 h van dentro del caso), 02 y 03 con tipo, título, descripción y «Ver caso».
   - Cada caso tiene su página con cuatro bloques: El problema, Lo que construí, El resultado, Herramientas. Caso 01 → `caso-facturas.html` (frase de entrada: «Reduje un 80 % el tiempo que el negocio dedicaba a registrar las facturas de proveedores»; el flujo ocupa todo el ancho de la pantalla y el resto de la página es plano, sin puntitos; flujo interactivo: Drive → Gemini → Sheets → Excel → aprobación → Odoo). Caso 02 → `caso-chuches.html`. Caso 03 → `caso-aplicacion.html`. En 02 y 03 el hueco de captura o diagrama está marcado como pendiente: no se inventan imágenes.
   - Power BI y Looker van juntos, en una sola tarjeta «en preparación», dentro de «Visualización de datos». Reporting y Excel no tienen casos: el filtro muestra «en preparación».
   - El tipo de «La aplicación creada» no está confirmado: solo aparece en «Todos».
6. Cómo trabajo (estilo Guillaume Goisset): flujo de 8 módulos conectados como en n8n, sobre un lienzo con puntitos, justo debajo de la introducción. Es interactivo: se activa paso a paso, con botones Anterior, Pausar y Siguiente. La banda ocupa todo el ancho de la pantalla (solo esta sección). Modelo elegido: «Escenario» (pasos pequeños arriba y el paso activo en grande debajo). Pasos (Primer contacto, Mapeo el negocio, Aíslo las fugas, Pongo precio a cada fuga, Diseño la solución, Propuesta, Entrega, Seguimiento). Nunca aparece 1.500 € en la web. El bloque de precios de Servicios se llama ahora «Cuánto cuesta».
7. Contacto: botón para reservar una llamada, horario de tarde y huecos para email y LinkedIn.
8. Pie de página.

**Diseño:** una sola versión, azul pastel, con fondo degradado difuminado y puntitos. Las páginas son `index.html`, `caso-facturas.html`, `caso-chuches.html` y `caso-aplicacion.html`. La guía de estilo está en [DISENO.md](DISENO.md). La versión verde (Calm Kit) se descartó y se borró. Tipografía: Satoshi. Cabecera: monograma «TS», «Tatiana Sánchez Gómez» y el rol «Analista financiera · Automatización».

## Pendiente

- La sección «Herramientas» de la landing se quitó por decisión de Tatiana: no se va a añadir. Las herramientas siguen apareciendo dentro de cada caso.

- Foto de Tatiana.
- Vídeo de presentación.
- Email de contacto.
- Enlace de LinkedIn.
- Enlace para reservar la llamada (ahora el botón apunta a `#`).
- Detalle de «La aplicación creada».
- Proyectos de Power BI y Looker.
- Confirmar que el paso «Comparación con el maestro de precios» cuelga de Google Sheets en el flujo real.
- Confirmar con el cliente que puede aparecer su nombre (Tienda Mundo Azucarado) en la web.

- Caso 01: los logos de Drive, Gemini y Sheets van como insignia en la esquina del nodo (elegido por Tatiana). Falta decidir cómo mostrar las herramientas en la página del caso (ahora está en «Quitar», con un selector temporal de opciones).

- Caso 01: quitado el nodo «Compara con el maestro de precios» del flujo (a petición de Tatiana). Herramientas: opción 2 (logos con nombre, sin recuadro). Pendiente: revisar el paso «Excel al programa de gestión»; la tabla de resultado y el texto del problema aún mencionan el maestro de precios.

- Caso 01 (flujo real según el script v5): Drive → Gemini → Sheets → Apps Script archiva y comprueba → ¿Cuadra todo? Sí: Odoo con PDF, el cliente revisa y aprueba; No: se corrige a mano y vuelve a Drive. Sin nodo Excel. Pendiente: los dos Excel y el agente de WhatsApp no aparecen; texto del problema/resultado aún habla de precios.

- Caso 01: animación elegida = «factura que viaja» (mini documento recorre el flujo en bucle; sin selector). Nodos centrados (icono arriba, texto centrado). «El resultado»: selector temporal con 3 opciones (tabla sin líneas / dos paneles / tarjeta por mejora).
