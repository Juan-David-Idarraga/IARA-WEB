# IARA — Home editorial

Sitio en HTML, CSS y JavaScript con servidor y build propios de Node.js. No utiliza Vite ni requiere instalar dependencias.

## Desarrollo

- `npm run dev`: abre `http://localhost:4173`. La variable `PORT` permite otro puerto.
- `npm run check`: comprueba la sintaxis de la aplicación y los scripts.
- `npm run build`: valida la ruta, limpia `dist/` y regenera la salida estática.

Edita exclusivamente `index.html`, `src/` y `public/`. `dist/` está ignorado por Git y nunca debe editarse manualmente. Reinicia el servidor al cambiar `scripts/`; para cambios de contenido, estilos o imágenes basta recargar. La publicación privada de Sites utiliza `.openai/hosting.json`.

## Única fuente de recursos

Todos los originales viven en `public/images/`, servidos como `/images/`:

- `logo-iara.svg`: emblema original, con relleno Jet Black.
- `portada.png`: única fotografía protagonista del Hero, conservando proporciones.
- `obras/`: 13 fotografías originales.
- `isamara/`: 3 láminas, `imagen1.jpeg` a `imagen3.jpeg`.
- `sofia/`: 1 lámina, `imagen1.jpeg`.

La auditoría comparó los 19 originales con `dist/images/`: eran idénticos. No había imágenes exclusivas de la salida ni una carpeta `images/` suelta. Se rescató la interacción de carpetas que existía solo en `dist/src/app.js` y se integró en la fuente. Los tres archivos de salida anteriores se conservaron en `.preview/pre-audit-dist/`, fuera del código publicado.

## Carpetas interactivas

`scripts/folder-images.mjs` enumera archivos reales con nombres `imagen1`, `Imagen1`, `imagen 1` o `Imagen 1`, números del 1 al 15 y extensiones JPG, JPEG, PNG o WEBP, sin distinguir mayúsculas. Ordena numéricamente y admite saltos. Si hay variantes del mismo número, elige una de forma determinista.

En desarrollo, `/images/folders.json` se calcula al solicitarlo. El build genera el mismo manifiesto en `dist/images/folders.json`. `discoverFolderImages()` lo consume una vez, sin sondear URL inexistentes ni provocar 404. Para añadir láminas, colócalas en la carpeta pública y recarga en desarrollo o vuelve a construir/publicar.

Cada carpeta empieza en portada; cada toque avanza una lámina y al final regresa a portada. La barra inferior permite saltar directamente. “Ampliar” abre la lámina activa en el panel lateral. Portada y fotografía ocupan todo el escenario 4:5 mediante posición absoluta. Las imágenes usan `object-fit: contain`.

## Vestidos separados

| Pieza | Fotografías exclusivas |
| --- | --- |
| Vestido Nuevo | `vestido nuevo 2.png`, `vestido nuevo.png` |
| Vestido Rococó | `vestido mujer 5.jpg`, `vestido 3.jpg` |
| Vestido Nupcial | `vestido blanco.jpg`, `vestido blanco 2.jpg`, `vestido blanco 3.jpg` |

Cada vestido tiene su selector numerado y galería independiente. El catálogo contiene cinco obras a medida: Vestido Nuevo, Vestido Rococó, Conjunto Vulnerabilidad, Conjunto Noxviria y Vestido Nupcial. Noxviria reúne las dos vistas `vestido hombre.jpg` y `vestido hombre 2.jpg`; la tarjeta duplicada de camisa fue retirada. Los guardados y la bolsa descartan identificadores que ya no existen.

## Identidad e interacciones

Paleta exclusiva: `#F6EFEF`, `#232624`, `#F7DCDF`, `#5B2326`. Fuentes: Libre Baskerville, Plus Jakarta Sans e IBM Plex Mono. Sin sombras ni esquinas redondeadas, excepto el clip decorativo autorizado. Las carpetas evocan el archivo físico mediante pestañas, hojas y filetes con los colores de marca.

Header de 80 px al inicio y 64 px después de 36 px de desplazamiento, subrayados Merlot y menú móvil con transición. Búsqueda, guardados y bolsa funcionan en el navegador. Las consultas preparan un mensaje para abrir en WhatsApp o copiar en Instagram. Nada se envía automáticamente.

Grilla de cinco columnas por encima de 1100 px, tres entre 801 y 1100 px y dos hasta 800 px. Los ajustes del Hero están limitados a móvil; el espacio interior de la fotografía deja el título completo sobre el tocado. El archivo lleva trama fina, Taller fondo Heavenly Pink y los expedientes fondo Jet Black. Scroll reveal y paneles respetan movimiento reducido.
