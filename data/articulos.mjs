/**
 * EL MUNDO CANINO — artículos educativos de MECO Mundo Canino.
 *
 * Contenido original en español, redactado a partir de las fuentes
 * listadas en data/fuentes.mjs. No reemplaza la consulta veterinaria.
 *
 * Para agregar un artículo: copia un bloque, cambia el slug y ejecuta
 *   node scripts/build.mjs
 * Eso regenera las páginas en /mundo-canino/ y el sitemap.
 *
 * cover.image: ruta opcional a una foto real de MECO (public/assets/meco/...).
 * cover.icon:  icono de respaldo mientras no haya foto.
 */
export const ARTICULOS = [
  {
    slug: "como-saber-si-mi-perro-esta-feliz",
    titulo: "¿Cómo saber si mi perro está feliz?",
    resumen: "Su cuerpo habla todo el tiempo. Aprende a leer las señales de un perro tranquilo, cómodo y con ganas de jugar.",
    categoria: "Comportamiento",
    lectura: 4,
    cover: { icon: "heart", tone: "royal", image: "public/assets/meco/dogs/tango-mora.webp", pos: "50% 45%" },
    intro:
      "Los perros no nos dicen con palabras cómo se sienten, pero su postura, sus orejas, su cola y su forma de moverse cuentan mucho. Aprender a observarlos es una de las formas más bonitas de cuidarlos.",
    secciones: [
      {
        h: "Señales de un perro relajado y contento",
        p: "La RSPCA, organización británica de bienestar animal, describe varias señales de un perro tranquilo y a gusto:",
        lista: [
          "Boca relajada y ligeramente abierta, con las orejas en su posición natural.",
          "Pelaje liso, sin erizarse, y cola que se mueve con soltura.",
          "Peso repartido de forma pareja en las cuatro patas.",
          "Cuando quiere jugar: cola alta, parte trasera levantada y ladridos de emoción.",
        ],
      },
      {
        h: "La felicidad también es bienestar",
        p: "Un perro feliz no es solo el que mueve la cola. También necesita un lugar cómodo y tranquilo para descansar, oportunidades diarias para correr, explorar y jugar, y estímulo mental con juguetes seguros. Según la RSPCA, la estimulación mental es tan importante como el ejercicio físico.",
      },
      {
        h: "Cada perro es distinto",
        p: "La energía, la forma de jugar y la manera de mostrar alegría cambian según la edad, la raza y la personalidad. Lo importante es conocer cómo es tu perro cuando está bien, para notar a tiempo cuando algo cambia.",
      },
    ],
    recomendaciones: [
      "Observa a tu perro en distintos momentos del día y fíjate en cómo se ve cuando está tranquilo.",
      "Dale juego y exploración todos los días, no solo paseos largos.",
      "Respeta sus momentos de descanso y ofrécele un rincón propio, seco y silencioso.",
    ],
    advertencias: [
      "Si notas cambios en su comportamiento habitual, la RSPCA recomienda consultar primero con el veterinario, que puede remitir a un especialista en comportamiento.",
    ],
    fuentes: ["rspcaLenguaje", "rspcaEntorno"],
    relacionados: ["senales-de-estres-en-perros", "como-ayudar-a-un-perro-a-mantenerse-activo"],
  },
  {
    slug: "senales-de-estres-en-perros",
    titulo: "¿Cuáles son las señales de estrés en los perros?",
    resumen: "Bostezos, lamidos, orejas hacia atrás… Reconocer el estrés a tiempo ayuda a evitar que se convierta en miedo o reactividad.",
    categoria: "Comportamiento",
    lectura: 5,
    cover: { icon: "behavior", tone: "navy", image: "public/assets/meco/dogs/bozal.webp", pos: "50% 40%" },
    intro:
      "El estrés no siempre se ve como un ladrido o un gruñido. Muchas veces aparece en gestos pequeños que pasan desapercibidos. Reconocerlos nos permite darle espacio al perro y cambiar la situación antes de que escale.",
    secciones: [
      {
        h: "Señales de preocupación o miedo",
        p: "Según la guía de lenguaje corporal de la RSPCA, un perro preocupado o con miedo puede mostrar:",
        lista: [
          "Cabeza y cuerpo bajos, cola entre las patas y orejas hacia atrás.",
          "Bostezos y lamido de labios fuera de contexto.",
          "Girar la cabeza o evitar el contacto visual.",
          "Levantar una pata delantera estando sentado o acostado.",
        ],
      },
      {
        h: "Cuando el malestar es mayor",
        p: "Un perro muy incómodo o molesto puede ponerse rígido con el peso hacia adelante, erizar el pelo, mostrar los dientes, fruncir la nariz o fijar la mirada. En ese momento lo más seguro es darle distancia y no forzar el contacto.",
      },
      {
        h: "Cómo trabajamos estas situaciones en MECO",
        p: "En MECO abordamos conductas como reactividad, frustración, hiperapego o protección de recursos con diagnóstico conductual, planes personalizados y seguimiento. La desensibilización ayuda a que el perro enfrente estímulos con más calma, paso a paso y respetando su ritmo.",
      },
    ],
    recomendaciones: [
      "Identifica qué situaciones lo ponen nervioso: ruidos, visitas, otros perros, la correa, el carro.",
      "Ofrécele siempre un lugar seguro donde pueda retirarse.",
      "Evita regañarlo por mostrar miedo: enséñale qué hacer en su lugar, con calma y refuerzo positivo.",
    ],
    advertencias: [
      "Un cambio brusco de comportamiento puede tener una causa médica, como dolor. Consulta primero con el veterinario.",
    ],
    fuentes: ["rspcaLenguaje", "rspcaEntorno"],
    relacionados: ["como-reconocer-senales-de-dolor", "como-saber-si-mi-perro-esta-feliz"],
  },
  {
    slug: "alimentos-que-un-perro-no-debe-comer",
    titulo: "¿Qué alimentos no debe consumir un perro?",
    resumen: "Chocolate, uvas, cebolla, xilitol… Algunos alimentos de nuestra mesa pueden ser peligrosos para ellos.",
    categoria: "Alimentación",
    lectura: 5,
    cover: { icon: "food", tone: "coral", image: "public/assets/meco/dogs/odin-comiendo.webp", pos: "50% 40%" },
    intro:
      "Compartir la comida es una forma de cariño, pero varios alimentos comunes en casa pueden causar desde malestar estomacal hasta intoxicaciones graves. Conocerlos es la mejor prevención.",
    secciones: [
      {
        h: "Alimentos que la ASPCA pide evitar",
        p: "El Centro de Control de Intoxicaciones de la ASPCA incluye en su lista, entre otros:",
        lista: [
          "Chocolate, café y cafeína: contienen metilxantinas, que pueden causar vómito, alteraciones del ritmo cardíaco, temblores y convulsiones. El chocolate oscuro es más riesgoso.",
          "Uvas y uvas pasas: pueden causar daño renal en perros.",
          "Cebolla, ajo y cebollín: irritan el estómago y pueden dañar los glóbulos rojos.",
          "Xilitol (endulzante de chicles y productos «sin azúcar»): puede bajar el azúcar en sangre y afectar el hígado.",
          "Nueces de macadamia: pueden causar debilidad, falta de coordinación y temblores en perros.",
          "Alcohol y masa cruda con levadura.",
          "Exceso de sal, huesos crudos, y carne o huevos crudos (riesgo de bacterias).",
          "Leche y lácteos: pueden causar diarrea porque digieren mal la lactosa.",
        ],
      },
      {
        h: "¿Y los premios de la mesa?",
        p: "La ASPCA recomienda limitar la «comida de personas», porque puede causar desequilibrios nutricionales, obesidad y perros quisquillosos para comer. Los complementos no deberían superar el 10 % de lo que el perro come al día.",
      },
    ],
    recomendaciones: [
      "Guarda chocolates, dulces sin azúcar y uvas fuera de su alcance.",
      "Explica a niños y visitas qué no se le puede dar.",
      "Si quieres darle premios, pregúntale a tu veterinario cuáles son adecuados para él.",
    ],
    advertencias: [
      "Si sospechas que tu perro comió algo tóxico, anota qué y cuánto comió y comunícate de inmediato con tu veterinario o con un servicio de urgencias veterinarias. No le induzcas el vómito ni le des medicamentos sin indicación profesional.",
    ],
    fuentes: ["aspcaAlimentos", "aspcaCuidado"],
    relacionados: ["por-que-es-importante-la-hidratacion", "que-necesita-un-cachorro-en-sus-primeros-meses"],
  },
  {
    slug: "por-que-es-importante-la-hidratacion",
    titulo: "¿Por qué es importante la hidratación?",
    resumen: "Agua limpia y fresca siempre disponible, y más cuidado en los días de calor. Así ayudas a prevenir el golpe de calor.",
    categoria: "Alimentación",
    lectura: 4,
    cover: { icon: "water", tone: "sky", image: "public/assets/meco/dogs/pastor-piscina.webp", pos: "50% 45%" },
    intro:
      "El agua es parte esencial de su bienestar diario. En una ciudad cálida como Cali, cuidar la hidratación y el calor es todavía más importante.",
    secciones: [
      {
        h: "Agua siempre disponible",
        p: "La ASPCA recomienda que el perro tenga agua limpia y fresca disponible en todo momento, y lavar con frecuencia los platos de comida y agua.",
      },
      {
        h: "El calor les afecta más de lo que creemos",
        p: "La AVMA (Asociación Americana de Medicina Veterinaria) recomienda ofrecer sombra, llevar agua suficiente para ti y para tu perro en las salidas, evitar superficies calientes como el asfalto, que pueden quemar las almohadillas, y nunca dejarlo dentro de un carro, aunque esté a la sombra o con las ventanas un poco abiertas.",
      },
      {
        h: "Señales de estrés por calor",
        p: "Según la AVMA, hay que estar atentos a:",
        lista: [
          "Jadeo excesivo, inquietud o ansiedad.",
          "Babeo abundante.",
          "Inestabilidad al caminar.",
          "Color anormal de encías o lengua.",
          "Desmayo o colapso.",
        ],
      },
    ],
    recomendaciones: [
      "Pasea en las horas más frescas del día y haz pausas frecuentes.",
      "Lleva agua y un recipiente en cada salida.",
      "Ten especial cuidado con perros de hocico corto o con sobrepeso, que tienen mayor riesgo.",
    ],
    advertencias: [
      "Si ves señales de estrés por calor, la AVMA indica buscar atención veterinaria de urgencia.",
    ],
    fuentes: ["aspcaCuidado", "avmaCalor"],
    relacionados: ["como-ayudar-a-un-perro-a-mantenerse-activo", "alimentos-que-un-perro-no-debe-comer"],
  },
  {
    slug: "cada-cuanto-necesita-un-perro-una-revision-veterinaria",
    titulo: "¿Cada cuánto necesita un perro una revisión veterinaria?",
    resumen: "Cachorros, adultos y perros mayores necesitan controles distintos. Detectar a tiempo hace la diferencia.",
    categoria: "Salud",
    lectura: 4,
    cover: { icon: "health", tone: "royal", image: "public/assets/meco/dogs/aslan.webp", pos: "50% 22%" },
    intro:
      "Las revisiones veterinarias no son solo para cuando el perro está enfermo. Los controles periódicos permiten detectar problemas antes de que se compliquen.",
    secciones: [
      {
        h: "Frecuencia orientativa según la edad",
        p: "El Manual Veterinario Merck, en su versión para propietarios, sugiere:",
        lista: [
          "Cachorros: cada 3 a 4 semanas hasta los 4 meses de edad.",
          "Adultos: al menos una vez al año.",
          "Perros mayores (más de 7 u 8 años): dos veces al año o más, a veces con exámenes de sangre o radiografías.",
        ],
      },
      {
        h: "Por qué vale la pena",
        p: "La AVMA explica que un problema detectado a tiempo tiene más probabilidades de tratarse con éxito, con menos dificultad y menor costo. El veterinario puede ajustar el plan de bienestar según la raza, la edad, el estilo de vida y la salud de cada perro.",
      },
    ],
    recomendaciones: [
      "Lleva un registro de vacunas, desparasitaciones y controles.",
      "Anota cambios en apetito, energía, peso o comportamiento para comentarlos en la consulta.",
      "Pregunta a tu veterinario qué plan preventivo es adecuado para tu perro.",
    ],
    advertencias: [
      "Esta frecuencia es orientativa. Tu veterinario puede recomendar controles distintos según la salud de tu perro.",
    ],
    fuentes: ["merckRutina", "avmaChequeos"],
    relacionados: ["por-que-es-importante-la-prevencion-veterinaria", "como-reconocer-senales-de-dolor"],
  },
  {
    slug: "como-cuidar-correctamente-el-pelaje",
    titulo: "¿Cómo cuidar correctamente el pelaje?",
    resumen: "Cepillado según el tipo de pelo, baños con productos para perros, uñas, oídos y dientes: una rutina de cuidado completa.",
    categoria: "Cuidado e higiene",
    lectura: 5,
    cover: { icon: "brush", tone: "sky", image: "public/assets/meco/dogs/nala.webp", pos: "50% 45%" },
    intro:
      "El cuidado del pelaje es salud y es vínculo. Una rutina de aseo bien hecha mantiene la piel sana y es una oportunidad para revisar a tu perro de pies a cabeza.",
    secciones: [
      {
        h: "Cepillado según el tipo de pelo",
        p: "La ASPCA sugiere adaptar la frecuencia al tipo de pelaje:",
        lista: [
          "Pelo corto y liso: una vez por semana.",
          "Pelo corto y denso: semanal, con cepillo de cerdas finas.",
          "Pelo largo y sedoso: todos los días.",
          "Pelo largo que se enreda: rutina diaria para evitar nudos.",
        ],
      },
      {
        h: "Baño",
        p: "Usa siempre champú formulado para perros, porque los de personas pueden irritar su piel. La ASPCA menciona bañar al menos cada tres meses, y con más frecuencia si pasa mucho tiempo al aire libre o tiene problemas de piel. Retira los nudos antes del baño y enjuaga muy bien.",
      },
      {
        h: "Uñas, oídos, ojos y dientes",
        lista: [
          "Uñas: córtalas cuando toquen el suelo o suenen al caminar, con mucho cuidado de no llegar a la parte viva.",
          "Oídos: revísalos con frecuencia, limpia solo la parte visible y nunca introduzcas nada en el canal auditivo. Sécalos bien después de nadar o del baño.",
          "Ojos: revisa que estén limpios y sin secreción; limpia con un algodón húmedo desde el lagrimal hacia afuera.",
          "Dientes: cepíllalos de 2 a 3 veces por semana con cepillo y crema dental para perros. Nunca uses crema dental humana.",
        ],
      },
    ],
    recomendaciones: [
      "Acostumbra a tu perro poco a poco a que le toquen patas, orejas y boca, con premios y calma.",
      "Aprovecha el cepillado para buscar pulgas, garrapatas, heridas o bultos.",
      "Si no te sientes seguro cortando uñas, pide ayuda a un profesional.",
    ],
    advertencias: [
      "Secreción persistente en ojos u oídos, mal olor, rascado constante o enrojecimiento son motivos para consultar al veterinario.",
    ],
    fuentes: ["aspcaAseo", "aspcaCuidado"],
    relacionados: ["cada-cuanto-necesita-un-perro-una-revision-veterinaria", "por-que-es-importante-la-prevencion-veterinaria"],
  },
  {
    slug: "como-ayudar-a-un-perro-a-mantenerse-activo",
    titulo: "¿Cómo ayudar a un perro a mantenerse activo?",
    resumen: "Ejercicio, juego y retos mentales. Un perro activo es un perro más equilibrado, y no se trata solo de cansarlo.",
    categoria: "Actividad y bienestar emocional",
    lectura: 4,
    cover: { icon: "agility", tone: "navy", image: "public/assets/meco/dogs/equilibrio.webp", pos: "50% 40%" },
    intro:
      "La actividad diaria cuida su cuerpo y su mente. Pero cansar mucho a un perro no es lo mismo que tenerlo equilibrado: también necesita olfatear, explorar, pensar y descansar.",
    secciones: [
      {
        h: "Ejercicio a su medida",
        p: "La ASPCA explica que el ejercicio ayuda a quemar calorías, estimula la mente y previene el aburrimiento y las conductas destructivas. La cantidad necesaria depende de la raza, el sexo, la edad y la salud de cada perro.",
      },
      {
        h: "Juego y mente activa",
        p: "La RSPCA recomienda acceso diario a un espacio seguro para correr, explorar y jugar, juguetes seguros y no tóxicos, y juegos que fortalezcan el vínculo. Además destaca que la estimulación mental es tan importante como la física.",
      },
      {
        h: "En MECO lo vivimos así",
        p: "En nuestras instalaciones combinamos patio, piscina, agility y ejercicios de propiocepción para trabajar equilibrio, coordinación, concentración y confianza. Porque entrenar también es jugar, explorar y superar nuevos retos.",
      },
    ],
    recomendaciones: [
      "Alterna paseos con juegos de olfato y búsqueda de premios.",
      "Pasea en las horas frescas y lleva agua.",
      "Incluye momentos de calma: el descanso también es parte del bienestar.",
    ],
    advertencias: [
      "Antes de empezar una rutina de ejercicio intenso, sobre todo con perros con sobrepeso, mayores o de hocico corto, consulta con tu veterinario.",
    ],
    fuentes: ["aspcaCuidado", "rspcaEntorno", "avmaCalor"],
    relacionados: ["como-saber-si-mi-perro-esta-feliz", "por-que-es-importante-la-hidratacion"],
  },
  {
    slug: "que-necesita-un-cachorro-en-sus-primeros-meses",
    titulo: "¿Qué necesita un cachorro durante sus primeros meses?",
    resumen: "Vacunas, desparasitación, alimentación por etapas y una socialización temprana y positiva.",
    categoria: "Salud",
    lectura: 5,
    cover: { icon: "puppy", tone: "coral", image: "public/assets/meco/dogs/odin-de-pie.webp", pos: "50% 22%" },
    intro:
      "Los primeros meses marcan su salud y su carácter para toda la vida. Es una etapa de mucho aprendizaje para el cachorro y para su familia.",
    secciones: [
      {
        h: "Salud desde el comienzo",
        p: "El Manual Veterinario Merck indica que los cachorros reciben vacunas cada 2 a 3 semanas hasta cerca de los 4 meses, y que deben mantenerse alejados de perros sin vacunar o con estado de vacunación desconocido hasta completar el esquema. También es frecuente que los veterinarios los desparasiten desde temprano.",
      },
      {
        h: "Alimentación por etapas",
        p: "Como referencia general, el Manual Merck sugiere:",
        lista: [
          "De 6 a 12 semanas: 4 comidas al día.",
          "De 3 a 6 meses: 3 comidas al día.",
          "De 6 a 12 meses: 2 comidas al día.",
          "Las razas grandes y gigantes pueden tardar cerca de 2 años en madurar, así que el cambio a comida de adulto depende de la raza.",
        ],
      },
      {
        h: "Socialización y hábitos",
        p: "Entre los 2 y los 4 meses de edad la socialización es especialmente importante: conocer personas y otros animales de forma positiva ayuda a prevenir miedos y problemas de conducta. Para el aprendizaje de dónde hacer sus necesidades, lo ideal es empezar temprano, ser constantes y premiar cuando lo hace en el lugar correcto.",
      },
    ],
    recomendaciones: [
      "Agenda la primera visita veterinaria apenas llegue a casa.",
      "Elige un alimento para cachorros de buena calidad, adecuado a su tamaño.",
      "Haz que cada experiencia nueva sea positiva y a su ritmo.",
    ],
    advertencias: [
      "El esquema de vacunas y desparasitación lo define tu veterinario. No uses productos ni medicamentos sin su indicación.",
    ],
    fuentes: ["merckCachorro", "aspcaCuidado"],
    relacionados: ["por-que-es-importante-la-prevencion-veterinaria", "alimentos-que-un-perro-no-debe-comer"],
  },
  {
    slug: "como-reconocer-senales-de-dolor",
    titulo: "¿Cómo reconocer señales de dolor?",
    resumen: "Ellos no pueden decirnos qué les duele. Cambios en el apetito, la postura o el carácter pueden ser la pista.",
    categoria: "Salud",
    lectura: 4,
    cover: { icon: "pulse", tone: "navy", image: "public/assets/meco/dogs/la-mona.webp", pos: "50% 60%" },
    intro:
      "Muchos perros esconden el dolor. Por eso es tan importante conocer su comportamiento normal y prestar atención a los cambios, incluso los pequeños.",
    secciones: [
      {
        h: "Señales que pueden indicar dolor",
        p: "El Manual Veterinario Merck menciona, entre otras:",
        lista: [
          "Menos apetito.",
          "Dificultad para acomodarse o quedarse quieto.",
          "Inquietud o agitación.",
          "Esconderse o alejarse.",
          "Cambios de carácter, irritabilidad o mal genio.",
          "Lamer, mordisquear o frotar mucho una zona del cuerpo.",
          "Cambios en la forma de caminar o en la postura, y respiración alterada.",
        ],
      },
      {
        h: "Otras señales para consultar",
        p: "La guía de cuidado de rutina del Manual Merck sugiere ir al veterinario si cualquiera de estas señales dura más de uno o dos días: no come o está menos activo, vómito o diarrea, cambios al orinar, tos o estornudos, secreciones en ojos, oídos o nariz, pérdida de pelo, picazón excesiva o cojera.",
      },
      {
        h: "Un tema que toman en serio los veterinarios",
        p: "La WSAVA (Asociación Mundial de Veterinarios de Pequeños Animales) publica guías globales para que los equipos veterinarios reconozcan, evalúen y traten el dolor, porque su manejo es clave para la salud y el bienestar animal.",
      },
    ],
    recomendaciones: [
      "Observa cómo se levanta, sube escaleras o se acuesta.",
      "Fíjate si evita que le toquen alguna parte del cuerpo.",
      "Anota desde cuándo notas el cambio para contárselo al veterinario.",
    ],
    advertencias: [
      "No le des medicamentos que no haya recetado un veterinario (la ASPCA lo advierte de forma expresa), incluidos los analgésicos de uso humano. Solo un veterinario puede indicar un tratamiento.",
    ],
    fuentes: ["merckDolor", "merckRutina", "wsavaDolor", "aspcaCuidado"],
    relacionados: ["cada-cuanto-necesita-un-perro-una-revision-veterinaria", "senales-de-estres-en-perros"],
  },
  {
    slug: "por-que-es-importante-la-prevencion-veterinaria",
    titulo: "¿Por qué es importante la prevención veterinaria?",
    resumen: "Vacunas, control de parásitos, salud dental y chequeos: el amor también es prevenir.",
    categoria: "Salud",
    lectura: 5,
    cover: { icon: "shield", tone: "royal", image: "public/assets/meco/dogs/pastor-pelota.webp", pos: "50% 30%" },
    intro:
      "Prevenir es más sencillo, más seguro y casi siempre menos costoso que tratar. Un buen plan preventivo, hecho con tu veterinario, protege a tu perro y a tu familia.",
    secciones: [
      {
        h: "Vacunación",
        p: "Según el Manual Veterinario Merck, las vacunas esenciales protegen contra moquillo, parvovirus y rabia. Otras dependen del lugar donde vive el perro y de su estilo de vida, y la frecuencia de los refuerzos varía. La WSAVA publica guías internacionales de vacunación que orientan a los veterinarios.",
      },
      {
        h: "Parásitos",
        p: "El Manual Merck menciona exámenes de materia fecal periódicos para detectar parásitos intestinales, y recuerda que algunos parásitos pueden pasar a las personas, por lo que es importante recoger las heces y lavarse bien las manos.",
      },
      {
        h: "Salud dental",
        p: "El cepillado regular con productos para perros, los juguetes dentales adecuados y las limpiezas profesionales cuando el veterinario las indique ayudan a cuidar su boca.",
      },
      {
        h: "Detectar a tiempo",
        p: "La AVMA explica que la atención preventiva, como vacunas y desparasitaciones, protege contra enfermedades graves y costosas de tratar, y que los problemas detectados a tiempo tienen más probabilidades de resolverse.",
      },
    ],
    recomendaciones: [
      "Pide a tu veterinario un plan preventivo según la edad y el estilo de vida de tu perro.",
      "Mantén al día su carné de vacunas.",
      "Si vas a viajar fuera de Colombia con tu perro, revisa los requisitos del ICA con anticipación.",
    ],
    advertencias: [
      "Los esquemas de vacunación y desparasitación los define un médico veterinario. Este contenido es informativo.",
    ],
    fuentes: ["merckRutina", "avmaChequeos", "avmaVacunas", "wsavaVacunas", "icaViajes"],
    relacionados: ["cada-cuanto-necesita-un-perro-una-revision-veterinaria", "que-necesita-un-cachorro-en-sus-primeros-meses"],
  },
];
