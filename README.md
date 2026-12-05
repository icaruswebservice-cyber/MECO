# MECO Mundo Canino — Sitio web

Sitio web oficial de **MECO Mundo Canino**, hotel y guardería canina en La Reforma, Cali.

Sitio estático (HTML, CSS y JavaScript sin dependencias ni paso de compilación). Se puede publicar tal cual en GitHub Pages, Netlify, Vercel, Cloudflare Pages o cualquier hosting.

## Estructura

```
index.html            Página principal (estructura y SEO)
404.html              Página de error
assets/js/config.js   ← DATOS DEL NEGOCIO (lo único que normalmente se edita)
assets/js/main.js     Lógica: render de secciones, WhatsApp, formulario, galería, animaciones
assets/css/styles.css Estilos
assets/img/           Imágenes (favicon, servicios/, galeria/, equipo/, testimonios/)
robots.txt, sitemap.xml, site.webmanifest
```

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
| Número de WhatsApp | `contact.whatsapp` | Tomado de las publicaciones de Instagram (310 555 8484). Confirmar. |
| Logotipo original | `brand.logo` | Pendiente (se usa un monograma) |
| Foto principal (hero) | `hero.image` | Pendiente |
| Fotos de servicios, equipo y galería | `services[].image`, `team[].image`, `gallery[].src` | Pendiente (la galería enlaza a las publicaciones de Instagram mientras tanto) |
| Tarifas | `services[].price` | Pendiente (están en la historia destacada "TARIFAS" de Instagram) |
| Dirección exacta y enlace de Google Maps | `contact.address.street`, `contact.mapsQuery`, `contact.mapsLink` | Pendiente (hoy: La Reforma, Cali) |
| Horarios | `contact.hours` | Pendiente |
| Correo electrónico | `contact.email` | Pendiente |
| Historia de la marca | `about.story` | Pendiente |
| Testimonios reales | `testimonials` | Pendiente |
| Dominio | `site.url`, `sitemap.xml`, `robots.txt` | Pendiente |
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
