# IARA — Home editorial

Home responsive desarrollada en HTML, CSS y JavaScript, sin dependencias de compilación.

## Uso local

Con Node.js 18 o posterior:

```sh
npm run dev
```

Abre `http://localhost:4173`. `npm run check` verifica la sintaxis y `npm run build` genera `dist/`, listo para un alojamiento estático. No hace falta ejecutar `npm install`.

## Identidad y fotografías

Se respeta la paleta de `AGENTS.md`. La instrucción del encargo usa Libre Baskerville para el Hero y los titulares, en lugar de Cormorant Garamond. Las fuentes se cargan desde Google Fonts; todas las imágenes son locales.

El SVG original `public/images/logo-iara.svg` contiene el emblema de ojo y sol. Se conserva su trazado y se cambia únicamente su relleno de negro a `#232624`. Se utiliza en Header y Footer acompañado de la palabra IARA.

Los originales no incluyen los nombres de las obras. La usuaria autorizó elegir la imagen más adaptada; las siguientes asociaciones son decisiones editoriales, no identificaciones verificadas:

| Uso | Archivo de `public/images/obras/` |
| --- | --- |
| Hero y propuesta nupcial | `vestido 2.jpg` |
| Camisa Entre Dos Formas | `vestido hombre 2.jpg` — detalle de confección |
| Vestido Moulage I | `vestido mujer 5.jpg` |
| Conjunto Vulnerabilidad | `vestido mujer 2.jpg` |
| Pieza Noxviria | `vestido hombre.jpg` |
| Miniatura a medida | `vestido mujer 3.jpg` |
| Miniatura de archivo | `vestido mujer 2.jpg` |
| Miniatura de ocasión | `vestido mujer 5.jpg` |

Las galerías también usan `vestido 3.jpg`, `vestido mujer 4.jpg`, `vestido mujer.jpg`, `vestido nuevo 2.png` y `vestido nuevo.png`. Se conservan disponibles `vestido.jpg` y `vestido 6.jpg`.

Se inspeccionaron las nueve referencias locales: `pagina web.jpg`, `pagina web referencia 2.jpg` y las siete capturas `WhatsApp Image 2026-12-01…`. Guiaron la composición monumental, los filetes, la grilla y la carpeta editorial. Las capturas de Instagram no se publican como fotografías de producto.

## Interacciones

- Menú móvil, búsqueda por nombre/técnica/colección, galerías y navegación por colecciones.
- Guardados y bolsa persistidos en el navegador con `localStorage`.
- Preparación de consultas a medida con copia del mensaje y enlace al Instagram de IARA.
- No se simulan pagos, disponibilidad ni envío de formularios: la confirmación del encargo se conversa con el atelier en Instagram.
- Paneles nativos `dialog`, cierre con Escape, gestión de foco, enlace para saltar al contenido y respeto por movimiento reducido.

Los nombres, precios y textos de las cuatro obras proceden del encargo. La selección fotográfica está centralizada en `src/app.js`; las tarjetas iniciales están en `index.html` para que el contenido principal esté disponible antes de ejecutar JavaScript.
