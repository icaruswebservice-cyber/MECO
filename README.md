# MECO Mundo Canino — Sitio web

Sitio web oficial de **MECO Mundo Canino**, hotel y guardería canina en La Reforma, Cali.

Sitio estático (HTML, CSS y JavaScript sin dependencias ni paso de compilación). Se puede publicar tal cual en GitHub Pages, Netlify, Vercel, Cloudflare Pages o cualquier hosting.

## Estructura

```
index.html                 Página principal
mundo-canino/              Centro de conocimiento "El Mundo Canino" (generado)
404.html                   Página de error
assets/js/config.js        ← DATOS DEL NEGOCIO (contacto, servicios, precios, horarios…)
assets/js/common.js        Funciones comunes: iconos, WhatsApp, menú, animaciones, diálogos
assets/js/main.js          Página principal: secciones, galería, visor, formulario
assets/js/content.js       Generado por scripts/build.mjs (no editar)
assets/css/styles.css      Estilos
data/meco-content.json     Contenido recopilado del Instagram (fotos, carruseles, reels)
data/articulos.mjs         Artículos de "El Mundo Canino"
data/bienestar.mjs         Temas de "Mucho más que cuidarlos, es entenderlos" y mensajes destacados
data/fuentes.mjs           Fuentes veterinarias consultadas (con enlace directo)
public/assets/meco/        Multimedia de la marca: logo, branding, dogs, services, products,
                           gallery, instagram (originales), videos, reels, banners, icons
scripts/build.mjs          Genera content.js, las páginas de artículos y sitemap.xml
scripts/import_media.py    Importa y optimiza las fotos y videos descargados del Instagram
```

## Flujo de trabajo

1. Edita `assets/js/config.js` o los archivos de `data/`.
2. Ejecuta `node scripts/build.mjs` (sin dependencias).
3. Publica.

## Fotos y videos del Instagram

`data/meco-content.json` registra las 12 publicaciones públicas del perfil (20 fotos contando carruseles y 9 reels) con su texto, fecha y enlace original. Mientras un archivo no está en el proyecto (`"available": false`), la galería abre la **inserción oficial de Instagram** de esa publicación.

Para incorporar los archivos originales (descargados como `meco_<código>_<n>.webp/.mp4`):

```bash
pip install pillow          # una sola vez; ffmpeg es opcional para recomprimir videos
python3 scripts/import_media.py RUTA/A/LA/CARPETA
node scripts/build.mjs
```

El script guarda los originales en `public/assets/meco/instagram/`, crea versiones WebP optimizadas y miniaturas en `gallery/`, copia los reels a `reels/` con póster y miniatura, y marca cada publicación como disponible. Los videos se reproducen solo cuando el visitante lo decide (sin reproducción automática).

No disponible sin iniciar sesión: historias destacadas (EQUIPO, SERVICIOS, TARIFAS) y publicaciones anteriores a las 12 visibles. No se encontraron productos en el perfil público, por eso el filtro "Productos" se oculta hasta que existan.

## Contenido educativo

Los artículos y temas de bienestar son textos originales en español basados en ASPCA, AVMA, RSPCA, Manual Veterinario Merck, WSAVA, WOAH, ICA y la Ley 1774 de 2016. Cada artículo cita sus fuentes con enlace directo y fecha de revisión, e incluye un aviso de que no reemplaza la consulta veterinaria. `scripts/build.mjs` valida que cada fuente citada exista.

## Cómo editar el contenido

Todo está en `assets/js/config.js`, con comentarios. Algunos ejemplos:

- **WhatsApp**: `contact.whatsapp` en formato internacional sin `+` (ej. `573001234567`). Todos los botones usan este número y su mensaje contextual en `whatsappMessages`.
- **Servicios y precios**: lista `services`. Si `price` es `null` se muestra "Precio a consultar".
- **Fotos**: sube el archivo a `assets/img/...` y pon la ruta en el campo `image` / `src` correspondiente.
- **Horarios**: `contact.hours`, por ejemplo `[{ days: "Lunes a viernes", hours: "7:00 a. m. – 6:00 p. m." }]`.
- **Testimonios**: `testimonials` (solo opiniones reales). Si está vacío se muestra un estado "Muy pronto".
- **Promociones**: `promotions` con fecha opcional `until` (se ocultan solas al vencer).

Un campo vacío (`""` o `null`) se trata como pendiente y el sitio lo oculta o muestra un estado neutro: nunca se inventa información.

## Datos pendientes por confirmar

| Dato | Campo en config.js | Estado |
|---|---|---|
| Número de WhatsApp | `contact.whatsapp` | Confirmado: MECO lo publica como "Reserva por WhatsApp 3105558484". |
| Logotipo original | `brand.logo` | Provisional: recorte de 516 px de la portada de un reel (`public/assets/meco/logo/`). Falta el archivo original en alta. |
| Foto principal (hero) | `hero.mascots` / `hero.image` | Mascotas ilustradas de MECO animadas (recorte del carrusel DcwGyGeoMxu). La foto de la piscina queda como alternativa. |
| Fotos y videos del Instagram | `public/assets/meco/` vía `scripts/import_media.py` | 10 de 12 importadas. Faltan `meco_Dce9ZNghHV9_1.webp` (foto de Evert) y `meco_Dce8swPhMPu_1.webp` |
| Tarifas | `services[].price` | Pendiente (están en la historia destacada "TARIFAS" de Instagram) |
| Dirección exacta y enlace de Google Maps | `contact.address`, `contact.geo`, `contact.mapsLink` | Tomados de la ficha de Google Maps del negocio (Vía La Reforma, Callejón Los Yarumos, Casa 5). Confirmar. |
| Horarios | `contact.hours` | Pendiente |
| Correo electrónico | `contact.email` | Pendiente |
| Historia de la marca | `about.story` | Pendiente |
| Testimonios reales | `testimonials` | Pendiente |
| Usuario de Instagram | `contact.instagram` | `meco_mundo_canino`. Una diapositiva muestra `@meco.mundocanino`, pero ese perfil no existe en Instagram. |
| Dominio | `site.url` (luego `node scripts/build.mjs`), `robots.txt` | Pendiente |
| Imagen para redes (1200×630) | `site.ogImage` | Pendiente |

## Formulario de contacto

- Sin configuración adicional, el formulario valida los campos y **abre WhatsApp con la solicitud ya redactada**; el cliente solo presiona "Enviar". No se simula ningún envío.
- Para recibir también las solicitudes por correo, crea un formulario gratuito en [Formspree](https://formspree.io) y pega su URL en `form.endpoint`. El sitio mostrará éxito solo si el servicio responde correctamente.

## Google Search Console y Analytics

- **Search Console**: agrega la propiedad con tu dominio y usa la verificación por etiqueta HTML: pega la etiqueta en el `<head>` de `index.html` (hay un comentario marcando el lugar). Luego envía `https://TU-DOMINIO.com/sitemap.xml`.
- **Google Analytics 4**: pega tu ID de medición (`G-XXXXXXXXXX`) en `analytics.gaMeasurementId`. Solo se carga si existe un ID real, y registra los clics de WhatsApp como evento `whatsapp_click`.

## Ver el sitio en local

```bash
python3 -m http.server 8000
# abre http://localhost:8000
```

## Publicar en GitHub Pages

Settings → Pages → Source: "Deploy from a branch" → `main` / root. Después actualiza el dominio en `config.js`, `sitemap.xml` y `robots.txt`.

## Imágenes: recomendaciones

- Formato JPG o WebP, máximo ~300 KB por foto.
- Hero: horizontal o vertical de al menos 1600 px de lado mayor.
- Servicios: 1200×750 px. Galería: 1200 px de lado mayor.
- Todas las imágenes del contenido se cargan con lazy loading.

## Peso de los videos

- `public/assets/meco/reels/` guarda las versiones web de los reels (H.264, 960 px de alto, `faststart`), unos 22 MB en total.
- Los videos originales que copia `import_media.py` en `public/assets/meco/instagram/*.mp4` están en `.gitignore`: se conservan en el equipo, no en el repositorio.
- Los recortes de portada, servicios y Nosotros (`banners/`, `services/`, `dogs/`) salen de fotos y fotogramas de publicaciones de MECO; se pueden reemplazar por fotos propias cambiando la ruta en `config.js` o `data/bienestar.mjs`.

## Publicar en Render

El repositorio incluye `render.yaml` (Blueprint de Render) para publicarlo como **sitio estático**:

- Comando de compilación: `node scripts/build.mjs && node scripts/dist.mjs`
- Carpeta publicada: `dist/` (solo archivos públicos; sin `data/`, `scripts/` ni los videos originales)
- Rama: `main`

Pasos: en Render, **New > Blueprint**, conecta GitHub, elige este repositorio y confirma. Cada `push` a `main` vuelve a publicar el sitio.
Con dominio propio, ponlo en `site.url` de `assets/js/config.js` (o en la variable de entorno `SITE_URL` en Render) para que el sitemap, `robots.txt` y las etiquetas canónicas lo usen. Si no hay ninguno, se usa la dirección `.onrender.com` que asigna Render.
