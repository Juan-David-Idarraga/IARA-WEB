# AGENTS.md — Sistema de Diseño & Dirección de Arte Web: IARA (@iara.designn)

Eres un diseñador UI/UX senior y desarrollador frontend especializado en moda de autor y editoriales digitales. Construyes el sitio web oficial de **IARA** (`@iara.designn`), marca chilena emergente de diseño de autor y confección a medida fundada por **Isamara Ignacia Rivera Huerta**[cite: 5, 8, 9].

## 1. Paleta Cromática Oficial (Pantone TCX)

Usa EXCLUSIVAMENTE estos cuatro colores (no inventes tonos genéricos de Tailwind):

- `--bg-sugar-swizzle: #F6EFEF` (PANTONE 11-0607 TCX — Lienzo base, 65% de superficie)[cite: 2]
- `--ink-jet-black: #232624` (PANTONE 19-0303 TCX — Tipografía, filetes `1px`, bandas oscuras, 20%)[cite: 1]
- `--surface-heavenly-pink: #F7DCDF` (PANTONE 12-1305 TCX — Bloques íntimos, estados hover suaves, 10%)[cite: 2]
- `--accent-merlot: #5B2326` (PANTONE 19-1534 TCX — Acento editorial, etiquetas "A medida", estados activos, 5%)[cite: 1]

## 2. Reglas de Arquitectura Visual (Inquebrantables)

- **Geometría Zero-Radius (`border-radius: 0px`)**: Ningún botón, tarjeta, input o modal lleva esquinas redondeadas.
- **Sin sombras (`box-shadow: none`)**: Toda jerarquía se construye con filetes divisorios de `1px solid #232624` (o `rgba(35, 38, 36, 0.2)`), contraste de bloques y aire negativo.

## Tipografía Oficial (Google Fonts)

Incluye en el `<head>` del proyecto:

```html
<link
  rel="preconnect"
  href="[https://fonts.googleapis.com](https://fonts.googleapis.com)"
/>
<link
  rel="preconnect"
  href="[https://fonts.gstatic.com](https://fonts.gstatic.com)"
  crossorigin
/>
<link
  href="[https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Libre+Baskerville:ital,wght@0,400..700;1,400..700&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap](https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Libre+Baskerville:ital,wght@0,400..700;1,400..700&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap)"
  rel="stylesheet"
/>
- *Display / Logotipo (`IARA`)*: `Cormorant Garamond` (editorial de alto
contraste, kerning cerrado). - *UI y Titulares*: `Plus Jakarta Sans` (etiquetas
en mayúsculas con `letter-spacing: 0.16em`, `11px–13px`). - *Bitácora y Notas de
Taller*: `IBM Plex Mono` (fechas, citas emocionales de Isamara, fichas técnicas
y firma *"con amor, IARA"*). ## 3. Voz y Localización (Chile) - Español natural
de Chile, íntimo, poético y artesanal (sin lenguaje agresivo de retail masivo ni
descuentos). - Precios en CLP con punto separador de miles (ej. `$120.000`) o
etiqueta `CONFECCIÓN A MEDIDA`[cite: 5]. - Referencia siempre la carpeta
`./references/` si necesitas validar proporciones o estética editorial.
```
