export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  name: string;
  menuName: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  body: string[];
  problemsTitle: string;
  problems: string[];
  includes: string[];
  faqs: Faq[];
  image: string;
  imageAlt: string;
};

export const services: Service[] = [
  {
    slug: "mantenimiento-jardines-sabadell",
    name: "Mantenimiento de jardines",
    menuName: "Mantenimiento de jardines",
    short:
      "Visitas periódicas para que el césped, los setos y las plantas estén siempre cuidados, sin que tengas que pensar en ello.",
    metaTitle: "Mantenimiento de jardines en Sabadell | Jardinero Alexandro",
    metaDescription:
      "Mantenimiento de jardines en Sabadell: siega, setos, abonado, malas hierbas y control del riego para casas, comunidades y empresas. Tel. 931 22 38 83.",
    h1: "Mantenimiento de jardines en Sabadell",
    lead:
      "El jardín agradece la constancia más que los grandes esfuerzos de vez en cuando. Nosotros ponemos esa constancia por ti.",
    body: [
      "Acordamos contigo un calendario de visitas que se adapta a las estaciones. En primavera y verano el jardín crece rápido y pide más atención; en otoño toca recoger hoja, y en invierno, revisar y preparar.",
      "Cada visita tiene su lista de tareas: cortar el césped a la altura adecuada, perfilar los bordes, recortar setos, abonar cuando corresponde y comprobar que el riego funciona. Al irnos, el jardín queda limpio.",
    ],
    problemsTitle: "Pensado para…",
    problems: [
      "Casas con jardín cuyos dueños no tienen tiempo.",
      "Comunidades de vecinos con zonas verdes y piscina.",
      "Empresas y naves con jardineras o zonas ajardinadas.",
      "Personas mayores que ya no pueden cuidar el jardín.",
      "Viviendas que se alquilan o están a la venta.",
    ],
    includes: [
      "Corte y perfilado del césped.",
      "Recorte de setos, arbustos y trepadoras.",
      "Abonado y control de malas hierbas.",
      "Comprobación del riego y recogida de restos.",
    ],
    faqs: [
      {
        q: "¿Hay un número mínimo de visitas?",
        a: "Lo ajustamos a cada jardín. Te proponemos una frecuencia tras verlo y la puedes cambiar cuando quieras.",
      },
      {
        q: "¿Traéis vuestras herramientas?",
        a: "Sí, venimos con todo el equipo y nos llevamos los restos vegetales.",
      },
      {
        q: "¿Mantenéis zonas comunes de comunidades?",
        a: "Sí, trabajamos para comunidades de vecinos y administradores de fincas de Sabadell.",
      },
    ],
    image: "/images/servicios/mantenimiento.webp",
    imageAlt: "Jardinero cortando el césped en un jardín de Sabadell",
  },
  {
    slug: "diseno-jardines-sabadell",
    name: "Diseño de jardines",
    menuName: "Diseño de jardines",
    short:
      "Proyectamos y plantamos jardines nuevos o renovados, pensados para tu forma de vivir el exterior.",
    metaTitle: "Diseño de jardines en Sabadell | Jardinero Alexandro",
    metaDescription:
      "Diseño y creación de jardines en Sabadell: jardines nuevos, reformas, terrazas y patios con plantas adaptadas al clima y de bajo mantenimiento.",
    h1: "Diseño de jardines en Sabadell",
    lead:
      "Primero pensamos en cómo vas a usar el jardín. Luego elegimos las plantas, los materiales y la distribución.",
    body: [
      "No es lo mismo un jardín para comer al aire libre que uno para que jueguen los niños o uno que solo se mira desde la ventana. Hablamos contigo, medimos el espacio y estudiamos la luz y la tierra.",
      "Proponemos un jardín con especies que se dan bien en el Vallès y que no te obliguen a estar pendiente cada día. Si quieres, lo completamos con riego automático, caminos o zonas de grava.",
    ],
    problemsTitle: "Es para ti si…",
    problems: [
      "Tienes un jardín vacío o recién terminado de obra.",
      "Tu jardín actual no tiene orden o da mucho trabajo.",
      "Quieres crear un rincón de sombra o más intimidad.",
      "Buscas un jardín que consuma menos agua.",
      "Quieres dar vida a una terraza o un patio.",
    ],
    includes: [
      "Visita, medición y propuesta.",
      "Selección de plantas adaptadas.",
      "Preparación del terreno y plantación.",
      "Riego y acabados si los necesitas.",
    ],
    faqs: [
      {
        q: "¿Puedo renovar solo una parte del jardín?",
        a: "Sí, podemos actuar por zonas: una entrada, un parterre, el fondo del jardín…",
      },
      {
        q: "¿Qué plantas recomendáis?",
        a: "Depende del sol y del uso, pero solemos trabajar con especies mediterráneas y resistentes, que piden menos agua.",
      },
      {
        q: "¿Hacéis también terrazas y áticos?",
        a: "Sí, diseñamos con jardineras y macetas para espacios pequeños.",
      },
    ],
    image: "/images/servicios/diseno.webp",
    imageAlt: "Jardín nuevo con plantas recién plantadas",
  },
  {
    slug: "poda-arboles-sabadell",
    name: "Poda de árboles",
    menuName: "Poda de árboles",
    short:
      "Poda de frutales, árboles de jardín y arbustos con la técnica y en la época que pide cada especie.",
    metaTitle: "Poda de árboles en Sabadell | Jardinero Alexandro",
    metaDescription:
      "Poda de árboles en Sabadell: frutales, ornamentales, setos y arbustos. Poda de formación, aclareo y saneamiento. Llama al 931 22 38 83.",
    h1: "Poda de árboles en Sabadell",
    lead:
      "Podar no es cortar ramas sin más. Es decidir cuáles quitar para que el árbol crezca sano, seguro y con buena forma.",
    body: [
      "Antes de cortar miramos la especie, la edad y el estado del árbol. Así elegimos el tipo de poda: de formación en árboles jóvenes, de aclareo para que la copa respire o de saneamiento para quitar madera muerta o enferma.",
      "Evitamos los desmoches, que debilitan el árbol y hacen que rebrote con ramas débiles. Trabajamos con cortes limpios y nos llevamos todos los restos.",
    ],
    problemsTitle: "Señales de que toca podar",
    problems: [
      "Ramas secas, rotas o con signos de enfermedad.",
      "Copa muy densa que no deja pasar el sol.",
      "Ramas que rozan la casa, el tejado o la valla del vecino.",
      "Frutales que han dejado de dar fruta en condiciones.",
      "Setos y arbustos que han perdido la forma.",
    ],
    includes: [
      "Revisión del árbol y propuesta de poda.",
      "Poda de formación, aclareo o saneamiento.",
      "Cortes limpios, sin desmochar.",
      "Retirada de ramas y restos.",
    ],
    faqs: [
      {
        q: "¿En qué época podáis?",
        a: "Depende de cada especie. Muchos árboles de hoja caduca se podan en invierno; los arbustos de flor, normalmente tras la floración.",
      },
      {
        q: "¿Qué pasa si un árbol se rompe con el viento?",
        a: "Es una urgencia. Llámanos y vamos a retirar las ramas peligrosas, también fuera de horario.",
      },
      {
        q: "¿Podáis árboles muy altos?",
        a: "Sí, con técnicas de poda en altura. Lo explicamos en ese servicio.",
      },
    ],
    image: "/images/servicios/poda.webp",
    imageAlt: "Poda de un árbol en un jardín",
  },
  {
    slug: "poda-altura-sabadell",
    name: "Poda en altura y urgencias",
    menuName: "Poda en altura y urgencias",
    short:
      "Pinos, plátanos, palmeras y árboles grandes. Y si un temporal tumba un árbol, te atendemos las 24 horas.",
    metaTitle: "Poda en altura y urgencias de árboles en Sabadell | Alexandro",
    metaDescription:
      "Poda en altura en Sabadell: pinos, plátanos y palmeras. Urgencias de árboles 24 h: árboles caídos y ramas peligrosas. Tel. 931 22 38 83.",
    h1: "Poda en altura y urgencias de árboles en Sabadell",
    lead:
      "Trabajar arriba exige equipo, técnica y experiencia. Y una rama a punto de caer no puede esperar a mañana.",
    body: [
      "Podamos y reducimos árboles de gran altura en casas, comunidades y fincas de Sabadell. Bajamos las ramas de forma controlada para no dañar tejados, vallas ni coches, y dejamos la zona limpia.",
      "Fuera de horario seguimos atendiendo urgencias de árboles: si el viento o la lluvia han tumbado un árbol, han partido una rama grande o un árbol ha quedado inclinado, llámanos a cualquier hora.",
    ],
    problemsTitle: "Llámanos cuanto antes si…",
    problems: [
      "Un árbol ha caído sobre la entrada, la valla o un coche.",
      "Hay una rama grande partida que cuelga sobre una zona de paso.",
      "Un árbol se ha inclinado después de un temporal.",
      "Tienes árboles altos que nunca se han podado.",
      "Las palmeras acumulan hojas secas.",
    ],
    includes: [
      "Valoración del riesgo.",
      "Trabajo en altura con equipo de seguridad.",
      "Descenso controlado de ramas y troncos.",
      "Retirada de restos y limpieza.",
    ],
    faqs: [
      {
        q: "¿Atendéis por la noche o en festivo?",
        a: "Sí, para árboles caídos o ramas peligrosas atendemos urgencias las 24 horas.",
      },
      {
        q: "¿Qué hago mientras llegáis?",
        a: "Mantén a las personas alejadas de la zona. Si hay cables afectados o el árbol corta la calle, avisa también al 112.",
      },
      {
        q: "¿Trabajáis en comunidades?",
        a: "Sí, podamos los árboles grandes de zonas comunes y jardines de comunidades.",
      },
    ],
    image: "/images/servicios/poda-altura.webp",
    imageAlt: "Jardinero podando un árbol alto con arnés",
  },
  {
    slug: "limpieza-jardines-sabadell",
    name: "Limpieza de jardines",
    menuName: "Limpieza de jardines",
    short:
      "Ponemos al día jardines que se han ido de las manos: maleza, hojarasca, plantas secas y restos fuera.",
    metaTitle: "Limpieza de jardines en Sabadell | Jardinero Alexandro",
    metaDescription:
      "Limpieza de jardines en Sabadell: jardines abandonados, maleza, hojas, plantas secas y restos. Dejamos el jardín listo para disfrutar.",
    h1: "Limpieza de jardines en Sabadell",
    lead:
      "A veces un jardín necesita un reinicio. Lo limpiamos de arriba abajo para que vuelvas a tener un espacio que te apetezca usar.",
    body: [
      "Retiramos maleza, hojarasca y plantas secas, recortamos lo que ha crecido sin control y sacamos a la luz el jardín que había debajo. Lo que vale la pena se conserva; lo demás, fuera.",
      "Es muy habitual al comprar o heredar una casa, antes de alquilarla o venderla, o al principio de la primavera.",
    ],
    problemsTitle: "Te ayudamos si…",
    problems: [
      "El jardín lleva meses o años sin tocarse.",
      "Vas a vender, alquilar o mudarte a la casa.",
      "Se ha acumulado mucha hoja en otoño.",
      "Hay macetas secas y restos en patios y terrazas.",
      "Ha terminado una obra y queda todo por recoger.",
    ],
    includes: [
      "Desbroce de maleza y hierbas.",
      "Retirada de hojarasca y plantas muertas.",
      "Recorte de setos y arbustos.",
      "Carga y retirada de residuos vegetales.",
    ],
    faqs: [
      {
        q: "¿Cuánto tarda una limpieza?",
        a: "En un jardín particular normal, entre una y dos jornadas, según el estado.",
      },
      {
        q: "¿Os lleváis todo?",
        a: "Sí, retiramos todos los restos vegetales.",
      },
      {
        q: "¿Podéis seguir con el mantenimiento después?",
        a: "Sí, muchos clientes empiezan con una limpieza y siguen con visitas periódicas.",
      },
    ],
    image: "/images/servicios/limpieza.webp",
    imageAlt: "Jardín limpio tras retirar maleza y hojas",
  },
  {
    slug: "cesped-artificial-sabadell",
    name: "Césped artificial",
    menuName: "Césped artificial",
    short:
      "Instalación de césped artificial en jardines, terrazas y piscinas, con la base bien preparada para que dure.",
    metaTitle: "Instalación de césped artificial en Sabadell | Alexandro",
    metaDescription:
      "Césped artificial en Sabadell: instalación en jardines, terrazas, áticos y piscinas. Nivelado, malla antihierbas y acabado sin juntas visibles.",
    h1: "Césped artificial en Sabadell",
    lead:
      "Verde todo el año, sin riego ni siega. Lo que marca la diferencia entre un buen césped artificial y uno que se arruga es la preparación.",
    body: [
      "Limpiamos la zona, nivelamos y compactamos el suelo y ponemos malla antihierbas. Sobre esa base extendemos el césped, unimos los rollos para que las juntas no se vean y lo fijamos bien.",
      "Te aconsejamos el tipo de césped según el uso: decorativo, de paso, para mascotas, para terraza o para el borde de la piscina.",
    ],
    problemsTitle: "Te encaja si…",
    problems: [
      "El césped natural se te seca o se llena de calvas.",
      "Quieres olvidarte de regar y segar.",
      "Tienes una terraza o ático sin vida.",
      "Necesitas una zona limpia para niños o perros.",
      "Quieres un borde de piscina cómodo.",
    ],
    includes: [
      "Limpieza y nivelado de la zona.",
      "Compactado y malla antihierbas.",
      "Colocación, uniones y fijación.",
      "Cepillado final.",
    ],
    faqs: [
      {
        q: "¿Se puede instalar sobre cemento o baldosa?",
        a: "Sí, en terrazas y patios se coloca sobre superficie dura, cuidando que el agua desagüe.",
      },
      {
        q: "¿Es buena opción con mascotas?",
        a: "Sí, hay modelos con buen drenaje pensados para perros.",
      },
      {
        q: "¿Qué mantenimiento necesita?",
        a: "Poco: cepillarlo de vez en cuando y retirar hojas.",
      },
    ],
    image: "/images/servicios/cesped.webp",
    imageAlt: "Césped artificial recién instalado",
  },
  {
    slug: "riego-automatico-sabadell",
    name: "Riego automático",
    menuName: "Riego automático",
    short:
      "Diseñamos, instalamos y reparamos riegos por goteo y aspersión para que cada planta reciba su agua.",
    metaTitle: "Riego automático en Sabadell | Jardinero Alexandro",
    metaDescription:
      "Instalación y reparación de riego automático en Sabadell: goteo, aspersión, programadores y fugas. Riega lo justo y ahorra tiempo.",
    h1: "Riego automático en Sabadell",
    lead:
      "Un riego bien pensado riega cada zona según lo que necesita, a primera hora y sin que tengas que estar pendiente.",
    body: [
      "Separamos el jardín en sectores: goteo para setos, parterres y macetas, y aspersión o difusores para el césped. Cada sector tiene su horario en el programador.",
      "También revisamos riegos que ya tienes: goteros tapados, fugas en tuberías, aspersores que no giran o programadores que se desconfiguran.",
    ],
    problemsTitle: "Te ayudamos si…",
    problems: [
      "Riegas a mano y te quita demasiado tiempo.",
      "Unas zonas se secan y otras se encharcan.",
      "Te vas de vacaciones y nadie riega.",
      "El riego pierde agua o hay aspersores rotos.",
      "No sabes programar el controlador.",
    ],
    includes: [
      "Diseño por sectores.",
      "Instalación de goteo, aspersión y programador.",
      "Reparación de fugas y piezas.",
      "Ajuste del programa según la estación.",
    ],
    faqs: [
      {
        q: "¿Se puede poner en un jardín ya hecho?",
        a: "Sí, se instala con la menor afectación posible a plantas y césped.",
      },
      {
        q: "¿Reparáis cualquier marca?",
        a: "Sí, revisamos y reparamos todo tipo de instalaciones de riego.",
      },
      {
        q: "¿Me enseñáis a usar el programador?",
        a: "Sí, te lo dejamos programado y te explicamos cómo cambiarlo en verano e invierno.",
      },
    ],
    image: "/images/servicios/riego.webp",
    imageAlt: "Sistema de riego por aspersión funcionando",
  },
  {
    slug: "desbroce-terrenos-sabadell",
    name: "Desbroce de terrenos",
    menuName: "Desbroce de terrenos",
    short:
      "Limpieza de parcelas, solares y márgenes llenos de maleza. Menos riesgo de incendio y un terreno en orden.",
    metaTitle: "Desbroce de terrenos y solares en Sabadell | Alexandro",
    metaDescription:
      "Desbroce de terrenos en Sabadell: parcelas, solares, fincas y márgenes. Corte de maleza y matorral y retirada de restos.",
    h1: "Desbroce de terrenos en Sabadell",
    lead:
      "La maleza seca en verano es combustible. Desbrozar a tiempo protege tu terreno y el de tus vecinos.",
    body: [
      "Desbrozamos solares, parcelas, fincas, márgenes y terrenos junto a viviendas. Elegimos desbrozadora o maquinaria según la superficie y lo cerrado que esté el matorral.",
      "Lo mejor es hacerlo antes de que llegue el calor. Al acabar retiramos los restos para no dejar material seco sobre el terreno.",
    ],
    problemsTitle: "Lo necesitas si…",
    problems: [
      "Tienes un solar o parcela sin edificar.",
      "El terreno linda con zona forestal.",
      "Te han pedido limpiar la parcela.",
      "Vas a empezar una obra y hay que despejar.",
      "Quieres recuperar un huerto o finca abandonada.",
    ],
    includes: [
      "Valoración del terreno.",
      "Desbroce con desbrozadora o maquinaria.",
      "Corte de matorral y arbustos.",
      "Retirada de restos.",
    ],
    faqs: [
      {
        q: "¿Cuál es la mejor época?",
        a: "Finales de primavera, antes de que la vegetación se seque con el calor.",
      },
      {
        q: "¿Trabajáis en terrenos grandes?",
        a: "Sí, desde solares urbanos hasta fincas amplias.",
      },
      {
        q: "¿Dejáis los restos en el terreno?",
        a: "No, los retiramos para no dejar material que pueda arder.",
      },
    ],
    image: "/images/servicios/desbroce.webp",
    imageAlt: "Parcela desbrozada",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const homeFaqs: Faq[] = [
  {
    q: "¿Qué horario tenéis?",
    a: "De 08:00 a 21:00. Si un árbol se cae o una rama queda colgando, atendemos urgencias las 24 horas.",
  },
  {
    q: "¿Vais a cualquier barrio de Sabadell?",
    a: "Sí, trabajamos en toda la ciudad: Centre, Gràcia, Creu Alta, Can Rull, Torre-romeu, Can Puiggener y el resto de barrios.",
  },
  {
    q: "¿Hacéis contratos de mantenimiento?",
    a: "Sí, con visitas periódicas que ajustamos al jardín y a la época del año.",
  },
  {
    q: "¿Retiráis los restos?",
    a: "Sí, en todos los trabajos nos llevamos los restos vegetales.",
  },
  {
    q: "¿Trabajáis para comunidades y empresas?",
    a: "Sí, mantenemos jardines de comunidades de vecinos, empresas y fincas.",
  },
  {
    q: "¿Cuánto tiempo lleváis?",
    a: "Llevamos 27 años como jardineros.",
  },
];
