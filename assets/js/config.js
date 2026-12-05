/**
 * ============================================================
 *  MECO Mundo Canino — CONFIGURACIÓN CENTRAL DEL SITIO
 * ============================================================
 *  Este es el ÚNICO archivo que necesitas editar para cambiar
 *  información comercial: contacto, servicios, precios, fotos,
 *  horarios, testimonios, promociones y equipo.
 *
 *  Reglas:
 *  - Un campo con valor null o "" se considera PENDIENTE y el
 *    sitio lo oculta o muestra un estado elegante "Próximamente".
 *  - No publiques datos que no estén confirmados por MECO.
 *  - Las rutas de imágenes son relativas a la raíz del sitio,
 *    por ejemplo: "assets/img/servicios/hotel.jpg".
 *
 *  Fuente de los datos confirmados: perfil público de Instagram
 *  @meco_mundo_canino (biografía y publicaciones, dic. 2026).
 * ============================================================
 */
window.MECO_CONFIG = {
  /* ---------- Marca ---------- */
  brand: {
    name: "MECO Mundo Canino",
    shortName: "MECO",
    tagline: "Hotel y Guardería Canina en Cali", // Bio de Instagram
    // Logotipo recortado de la portada del reel DcTnQ1HguSJ (540 px).
    // PENDIENTE: reemplazar por el archivo original en alta (SVG o PNG transparente).
    logo: "public/assets/meco/logo/meco-logo.webp",
  },

  /* ---------- Sitio / SEO ---------- */
  site: {
    // PENDIENTE: dominio definitivo (sin "/" final). Se usa en Open Graph y datos estructurados.
    // Recuerda actualizarlo también en sitemap.xml y robots.txt.
    url: "",
    locale: "es_CO",
    // PENDIENTE: imagen para compartir en redes (1200x630 px). Ej: "assets/img/og-image.jpg"
    ogImage: null,
  },

  /* ---------- Analítica (opcional) ----------
   * Solo se carga si pones un ID real. No hay integraciones ficticias.
   * Google Search Console: ver instrucciones en README.md.
   */
  analytics: {
    gaMeasurementId: "", // Ej: "G-XXXXXXXXXX"
  },

  /* ---------- Contacto ---------- */
  contact: {
    // Número publicado en las publicaciones de Instagram (📲 310 555 8484).
    // Formato internacional SIN "+", espacios ni guiones.
    // Confirmado: MECO lo publica como "Reserva por WhatsApp 3105558484" (carrusel DcwGyGeoMxu).
    whatsapp: "573105558484",
    phoneDisplay: "310 555 8484",
    phone: "+573105558484",
    instagram: "meco_mundo_canino",
    email: "", // PENDIENTE
    // Dirección de la ficha de Google Maps del negocio (mismo teléfono que en Instagram).
    address: {
      street: "Vía La Reforma, Callejón Los Yarumos, Casa 5",
      neighborhood: "La Reforma",
      city: "Cali",
      region: "Valle del Cauca",
      country: "CO",
    },
    // Punto exacto de la ficha de Google Maps (Plus Code 9CXH+QW Cali).
    geo: { lat: 3.3994372, lng: -76.5701901 },
    mapsQuery: "MECO Mundo Canino, Vía La Reforma, Cali",
    // Abre la ficha del negocio en Google Maps (app o web)
    mapsLink: "https://maps.google.com/?cid=5464574567282099480",
    // Horarios de atención. PENDIENTE. Ejemplo de formato:
    // [{ days: "Lunes a viernes", hours: "7:00 a. m. – 6:00 p. m." }]
    hours: [],
    // Servicio 24/7 mencionado en Instagram para el hotel ("cuidado 24/7").
    hoursNote: "Acompañamiento 24/7 para huéspedes del hotel.",
  },

  /* ---------- Mensajes de WhatsApp predeterminados ---------- */
  whatsappMessages: {
    general: "Hola, MECO Mundo Canino. Quisiera obtener información.",
    header: "Hola, MECO Mundo Canino. Vi su página web y quisiera más información.",
    hero: "Hola, MECO Mundo Canino. Quiero conocer sus servicios para mi perro.",
    floating: "Hola, MECO Mundo Canino. Quisiera obtener información.",
    gallery: "Hola, MECO Mundo Canino. Vi su galería y quisiera más información.",
    footer: "Hola, MECO Mundo Canino. Quisiera agendar o recibir información.",
    serviceInfo: "Hola, MECO Mundo Canino. Quisiera información sobre el servicio de {servicio}.",
    serviceAvailability:
      "Hola, MECO Mundo Canino. Quisiera consultar disponibilidad para el servicio de {servicio}.",
    team: "Hola, MECO Mundo Canino. Quisiera hablar con {persona} sobre mi perro.",
    media: "Hola, MECO Mundo Canino. Vi la publicación «{tema}» en su página y quisiera más información.",
    wellness: "Hola, MECO Mundo Canino. Leí sobre {tema} en su página y quisiera más información.",
    community: "Hola, MECO Mundo Canino. Quiero compartir la historia de mi perro con ustedes.",
    products: "Hola, MECO Mundo Canino. Quisiera información sobre sus productos.",
  },

  /* ---------- Portada ---------- */
  hero: {
    title: "Un segundo hogar para tu mejor amigo",
    // Frase publicada por MECO: "Un segundo hogar para tu mejor amigo."
    lead:
      "En MECO Mundo Canino tu perro disfruta de juego, socialización, entrenamiento y acompañamiento 24/7 en un ambiente seguro, respetuoso y lleno de amor, en La Reforma, Cali.",
    // Mascotas ilustradas de MECO (recortadas de la foto 1 del carrusel DcwGyGeoMxu),
    // en dos capas animadas. Pon mascots: null para usar la foto de "image".
    mascots: {
      back: "public/assets/meco/branding/mascota-cocker.webp",
      front: "public/assets/meco/branding/mascota-pit.webp",
      alt: "Las dos mascotas de MECO Mundo Canino, felices y en movimiento",
    },
    // Foto alternativa (recorte de la foto de la piscina del carrusel DcwGyGeoMxu).
    image: "public/assets/meco/banners/hero-piscina.webp",
    // Mientras no haya foto propia, se usa esta foto del Instagram si ya fue importada
    // (id de publicación y número de foto en data/meco-content.json).
    contentRef: { id: "DcwGyGeoMxu", index: 0 },
    imageAlt: "Integrante del equipo de MECO con un perro en la piscina",
  },

  /* ---------- Instalaciones (confirmadas en la bio) ---------- */
  facilities: [
    { icon: "patio", name: "Patio", text: "Espacio al aire libre para jugar y explorar." },
    { icon: "pool", name: "Piscina", text: "Diversión y ejercicio refrescante." },
    { icon: "agility", name: "Agility", text: "Circuitos para equilibrio, coordinación y confianza." },
    { icon: "gym", name: "Gimnasio", text: "Propiocepción y control corporal." },
    // Publicado en el carrusel DcwGyGeoMxu ("Ellos también merecen vacaciones")
    { icon: "food", name: "Comida personalizada", text: "Alimentación adaptada a cada perrito durante su estadía." },
    { icon: "users", name: "Acompañamiento 24/7", text: "Siempre hay mínimo dos personas en el lugar." },
  ],

  /* ---------- Nosotros ---------- */
  about: {
    // Textos basados en lo que MECO publica en Instagram. La HISTORIA de la marca
    // (año de fundación, fundadores, trayectoria) está PENDIENTE: escríbela aquí.
    story: "",
    philosophy:
      "Amar a nuestros perros también es aprender a entender lo que realmente necesitan. Trabajamos desde la confianza, la comunicación y el vínculo para construir aprendizajes que perduren.",
    mission:
      "Trabajar contigo para entender a tu perro, identificar la raíz de sus conductas y construir soluciones reales y duraderas.",
    values: [
      { name: "Respeto", text: "Respetamos el ritmo de cada perro y construimos experiencias positivas, paso a paso." },
      { name: "Vínculo", text: "Cada sesión es una oportunidad para fortalecer la relación entre tu perro y tu familia." },
      { name: "Bienestar", text: "Olfatear, explorar, pensar, aprender y relajarse también son parte de un perro equilibrado." },
      { name: "Amor", text: "Un ambiente seguro y lleno de cariño, para que se sientan como en casa." },
    ],
    differentiators: [
      "Hotel y guardería con patio, piscina, agility y gimnasio",
      "Diagnóstico conductual y planes personalizados",
      "Seguimiento de resultados junto a la familia",
      "Acompañamiento 24/7, con mínimo dos personas siempre presentes",
      "Metodología basada en el respeto: no obligamos a tu perrito a hacer nada que no quiera",
      "Cada perrito tiene su propio grupito de amigos para que socialice a su ritmo",
      "Aquí no son huéspedes, son parte de nuestra familia",
    ],
    // Recortes de publicaciones de MECO (carrusel DcwGyGeoMxu y reel DdhC2csM_Kf).
    images: [
      { src: "public/assets/meco/services/patio-instalaciones.webp", alt: "Zona techada de MECO con obstáculos de agility y césped" },
      { src: "public/assets/meco/dogs/guarderia-amigos.webp", alt: "Dos perros de la guardería de MECO" },
      { src: "public/assets/meco/banners/hero-piscina.webp", alt: "Integrante del equipo de MECO con un perro en la piscina" },
    ],
  },

  /* ---------- Equipo ---------- */
  team: [
    {
      name: "Evert Ramírez",
      role: "Entrenador canino",
      bio: "Con pasión, experiencia y mucho respeto por cada peludo, Evert acompaña a las familias en el camino hacia una convivencia más equilibrada.",
      image: null,
      contentRef: { id: "Dce9ZNghHV9", index: 0 }, // Foto de su presentación en Instagram
    },
  ],

  /* ---------- Servicios ----------
   * Solo servicios mencionados por MECO en Instagram.
   * price: null  → no se muestra precio (se invita a consultar).
   * price: "$00.000 / noche" → se muestra tal cual. Las TARIFAS oficiales están
   * en la historia destacada "TARIFAS 🐾" de Instagram: PENDIENTE transcribirlas aquí.
   */
  services: [
    {
      id: "hotel",
      name: "Hotel canino",
      icon: "hotel",
      summary: "Un segundo hogar mientras no estás.",
      description:
        "Estadías con juego, descanso, socialización, piscina, paseos y acompañamiento 24/7, en un ambiente seguro y lleno de amor.",
      features: ["Acompañamiento 24/7", "Piscina y patio", "Socialización y juego"],
      price: null,
      image: "public/assets/meco/services/hotel.webp", // recorte de una publicación de MECO
      imagePos: "50% 55%", // encuadre (object-position)
      contentRef: { id: "DcTnQ1HguSJ", index: 0 }, // portada del reel relacionado
      featured: true,
    },
    {
      id: "guarderia",
      name: "Guardería canina",
      icon: "daycare",
      summary: "Días llenos de actividad y aprendizaje.",
      description:
        "Una buena guardería no es solo jugar: es aprender, socializar y pasarla increíble. Juegos, ejercicio, socialización y entrenamiento durante el día.",
      features: ["Juego y ejercicio", "Socialización", "Entrenamiento"],
      price: null,
      image: "public/assets/meco/services/guarderia.webp", // recorte de una publicación de MECO
      imagePos: "50% 30%", // encuadre (object-position)
      contentRef: { id: "DdhC2csM_Kf", index: 0 }, // portada del reel relacionado
    },
    {
      id: "adiestramiento",
      name: "Adiestramiento y educación canina",
      icon: "training",
      summary: "Herramientas para desenvolverse mejor en el mundo.",
      description:
        "Educar a tu perro no se trata solo de un «sentado» o un «quieto»: trabajamos desde la confianza, la comunicación y el vínculo para aprendizajes que perduren.",
      features: ["Planes personalizados", "Trabajo con la familia", "Refuerzo del vínculo"],
      price: null,
      image: "public/assets/meco/services/adiestramiento.webp", // recorte de una publicación de MECO
      imagePos: "50% 25%", // encuadre (object-position)
      contentRef: { id: "DdMVAj5TBvi", index: 0 }, // portada del reel relacionado
    },
    {
      id: "conducta",
      name: "Modificación de conducta",
      icon: "behavior",
      summary: "Entender la raíz, construir soluciones reales.",
      description:
        "Diagnóstico conductual, planes personalizados y seguimiento de resultados para protección de recursos, hiperapego, frustración, reactividad y agresividad. Incluye trabajo de desensibilización, respetando el ritmo de cada perro.",
      features: ["Diagnóstico conductual", "Desensibilización", "Seguimiento de resultados"],
      price: null,
      image: "public/assets/meco/services/conducta.webp", // recorte de una publicación de MECO
      imagePos: "50% 35%", // encuadre (object-position)
      contentRef: { id: "DcWaFKaOEIT", index: 0 }, // portada del reel relacionado
    },
    {
      id: "agility",
      name: "Agility y propiocepción",
      icon: "agility",
      summary: "Perros más seguros, ágiles y felices.",
      description:
        "Ejercicios que trabajan equilibrio, coordinación, concentración, confianza y control corporal. Porque entrenar también es jugar, explorar y superar nuevos retos.",
      features: ["Equilibrio y coordinación", "Concentración", "Confianza"],
      price: null,
      image: "public/assets/meco/dogs/equilibrio.webp", // recorte de una publicación de MECO
      imagePos: "50% 25%", // encuadre (object-position)
      contentRef: { id: "DcbqWgJBJ1E", index: 0 }, // portada del reel relacionado
    },
  ],

  /* ---------- Promociones ----------
   * Se muestran como una franja destacada solo si hay alguna activa.
   * Ej: { text: "10% en tu primera noche de hotel", until: "2027-01-31" }
   */
  promotions: [],

  /* ---------- Galería, comunidad e Instagram ----------
   * El contenido multimedia vive en data/meco-content.json (fotos, carruseles y
   * reels recopilados del Instagram, con su publicación de origen).
   * Los artículos y temas de bienestar viven en data/articulos.mjs y data/bienestar.mjs.
   * Después de editarlos ejecuta: node scripts/build.mjs
   */

  /* ---------- Testimonios ----------
   * SOLO opiniones reales y verificadas. Formato:
   * { name: "Nombre", pet: "Mascota", text: "Comentario", rating: 5, image: null, source: "Google" }
   */
  testimonials: [],

  /* ---------- Formulario de contacto ----------
   * Sin servidor propio, el formulario envía la solicitud por WhatsApp (real y funcional).
   * Si quieres recibirla también por correo, crea un formulario en un servicio como
   * Formspree (https://formspree.io) y pega aquí su URL de envío ("https://formspree.io/f/xxxx").
   */
  form: {
    endpoint: "",
    inquiryTypes: [
      "Hotel canino",
      "Guardería canina",
      "Adiestramiento y educación canina",
      "Modificación de conducta",
      "Agility y propiocepción",
      "Tarifas y disponibilidad",
      "Otra consulta",
    ],
  },
};
