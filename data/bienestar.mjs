/**
 * Sección "MUCHO MÁS QUE CUIDARLOS, ES ENTENDERLOS".
 * Cinco temas de bienestar. Contenido original basado en data/fuentes.mjs.
 * image: ruta opcional a una foto real de MECO (public/assets/meco/...).
 */
export const BIENESTAR = [
  {
    id: "alimentacion",
    titulo: "Alimentación responsable",
    icon: "food",
    tone: "coral",
    image: "public/assets/meco/dogs/odin-comiendo.webp", // fotograma de un reel de MECO
    imagePos: "50% 40%",
    descripcion: "Una dieta equilibrada, agua fresca siempre y atención a lo que nunca debe llegar a su plato.",
    puntos: [
      ["Dieta equilibrada", "Un alimento completo y de calidad, adecuado a su etapa de vida. Los premios y extras no deberían pasar del 10 % de lo que come al día (ASPCA)."],
      ["Hidratación", "Agua limpia y fresca disponible en todo momento, con los platos lavados con frecuencia (ASPCA). En días de calor, lleva agua en cada salida (AVMA)."],
      ["Según su edad y necesidades", "Los cachorros comen más veces al día que los adultos, y las razas grandes maduran más lento (Manual Merck). La WSAVA recomienda evaluar la nutrición y la condición corporal en cada consulta veterinaria."],
      ["Alimentos peligrosos", "Chocolate, café, uvas y pasas, cebolla y ajo, xilitol, nueces de macadamia, alcohol y masa cruda, entre otros (ASPCA)."],
      ["Consulta a tu veterinario", "Él es quien puede definir cantidades, tipo de alimento y dietas especiales según la salud de tu perro."],
    ],
    fuentes: ["aspcaCuidado", "aspcaAlimentos", "avmaCalor", "merckCachorro", "wsavaNutricion"],
    articulos: ["alimentos-que-un-perro-no-debe-comer", "por-que-es-importante-la-hidratacion"],
  },
  {
    id: "salud",
    titulo: "Salud y prevención",
    icon: "shield",
    tone: "royal",
    image: "public/assets/meco/dogs/aslan.webp", // fotograma de un reel de MECO
    imagePos: "50% 22%",
    descripcion: "Vacunas, desparasitación, chequeos y salud dental. Prevenir también es una forma de amar.",
    puntos: [
      ["Vacunación", "Las vacunas esenciales protegen contra moquillo, parvovirus y rabia; otras dependen del entorno y el estilo de vida (Manual Merck)."],
      ["Desparasitación", "Controles periódicos de parásitos intestinales. Algunos pueden pasar a las personas: recoge las heces y lávate las manos (Manual Merck)."],
      ["Revisiones veterinarias", "Cachorros cada 3–4 semanas hasta los 4 meses, adultos al menos una vez al año y mayores de 7–8 años dos veces al año o más (Manual Merck)."],
      ["Higiene dental", "Cepillado regular con productos para perros, juguetes dentales y limpiezas profesionales cuando se indiquen."],
      ["Señales de alerta", "No come, vómito o diarrea, tos, secreciones, cojera o cambios al orinar: consulta si duran más de uno o dos días (Manual Merck)."],
    ],
    fuentes: ["merckRutina", "avmaChequeos", "wsavaVacunas"],
    articulos: ["por-que-es-importante-la-prevencion-veterinaria", "cada-cuanto-necesita-un-perro-una-revision-veterinaria", "como-reconocer-senales-de-dolor"],
  },
  {
    id: "cuidado",
    titulo: "Cuidado e higiene",
    icon: "brush",
    tone: "sky",
    image: "public/assets/meco/dogs/pastor-piscina.webp", // fotograma de un reel de MECO
    imagePos: "50% 45%",
    descripcion: "Cepillado, pelaje, oídos, uñas y baño con productos seguros. El aseo también es vínculo.",
    puntos: [
      ["Cepillado y pelaje", "Desde una vez por semana en pelo corto hasta todos los días en pelo largo (ASPCA)."],
      ["Oídos", "Revísalos con frecuencia, limpia solo la parte visible y nunca introduzcas nada en el canal (ASPCA)."],
      ["Uñas", "Córtalas cuando toquen el suelo, sin llegar a la parte viva (ASPCA)."],
      ["Baño adecuado", "Con champú para perros, sin nudos y con buen enjuague (ASPCA)."],
      ["Productos seguros", "Nunca uses champú ni crema dental de personas: pueden irritar o ser dañinos (ASPCA)."],
    ],
    fuentes: ["aspcaAseo", "aspcaCuidado"],
    articulos: ["como-cuidar-correctamente-el-pelaje"],
  },
  {
    id: "actividad",
    titulo: "Actividad física y bienestar emocional",
    icon: "agility",
    tone: "navy",
    image: "public/assets/meco/dogs/disco.webp", // fotograma de un reel de MECO
    imagePos: "50% 40%",
    descripcion: "Paseos, juego, retos mentales, socialización y descanso, respetando los tiempos de cada perro.",
    puntos: [
      ["Paseos diarios", "Acceso diario a un espacio seguro para correr y explorar (RSPCA), en las horas frescas del día (AVMA)."],
      ["Juego y estimulación mental", "La estimulación mental es tan importante como el ejercicio físico (RSPCA)."],
      ["Socialización responsable", "Encuentros positivos con otros perros cuando es apropiado (RSPCA), con especial cuidado en la etapa de cachorro (Manual Merck)."],
      ["Descanso", "Un lugar cómodo, seco, limpio y tranquilo para descansar sin interrupciones (RSPCA)."],
      ["Prevenir el estrés", "Un refugio seguro siempre disponible y atención a sus señales: bostezos, lamidos, cola baja (RSPCA). Cada perro tiene su ritmo."],
    ],
    fuentes: ["rspcaEntorno", "rspcaLenguaje", "avmaCalor", "merckCachorro"],
    articulos: ["como-ayudar-a-un-perro-a-mantenerse-activo", "senales-de-estres-en-perros", "como-saber-si-mi-perro-esta-feliz"],
  },
  {
    id: "tenencia",
    titulo: "Tenencia responsable",
    icon: "home",
    tone: "coral",
    image: "public/assets/meco/dogs/odin.webp", // fotograma de un reel de MECO
    imagePos: "50% 35%",
    descripcion: "Identificación, esterilización informada, adopción responsable y protección frente al abandono.",
    puntos: [
      ["Identificación y seguridad", "Placa con datos y microchip ayudan a que un perro perdido vuelva a casa (ASPCA)."],
      ["Esterilización informada", "Tiene beneficios y también riesgos; la decisión y el momento se definen con el veterinario según cada perro (AVMA)."],
      ["Adopción responsable", "Tener un perro es un compromiso para toda su vida: bienestar, socialización, educación con refuerzo y atención veterinaria (WOAH)."],
      ["Protección frente al abandono", "Si un dueño ya no puede cuidarlo, debe buscarle otro hogar o un centro de adopción, nunca abandonarlo (WOAH)."],
      ["Respeto y protección animal", "En Colombia, la Ley 1774 de 2016 reconoce a los animales como seres sintientes que no deben sufrir hambre, sed, dolor injustificado, miedo ni estrés."],
    ],
    fuentes: ["aspcaCuidado", "avmaMicrochip", "avmaEsterilizacion", "woahPerros", "ley1774"],
    articulos: ["por-que-es-importante-la-prevencion-veterinaria"],
  },
];

/** Mensajes editoriales destacados (se distribuyen por la página, no todos juntos). */
export const MENSAJES = {
  prevenir: { texto: "El amor también es prevenir.", sub: "Vacunas, chequeos y atención diaria: pequeños gestos que cuidan toda una vida." },
  senales: { texto: "Ellos no pueden decirnos qué les duele.", sub: "Aprendamos a reconocer sus señales." },
  momento: { texto: "Un paseo, un juego y un momento de atención pueden hacer la diferencia.", sub: "" },
};
