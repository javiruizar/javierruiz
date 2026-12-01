/**
 * Páginas dedicadas de cada servicio (plan-seo.md, Fase 2).
 * Cada página ataca una intención de búsqueda concreta; los componentes solo pintan.
 */

import type { ServiceId } from "@/content/site";

export type LandingSlug = "diseno-web" | "seo" | "google-business";

export interface LandingSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface PricingPlan {
  name: string;
  description: string;
  /** Precio orientativo "desde" en euros (sin IVA). null = se muestra "presupuesto a medida". */
  from: number | null;
  /** Sufijo del precio, p. ej. "/mes". */
  period?: string;
  includes: string[];
}

export interface LandingPage {
  slug: LandingSlug;
  serviceId: ServiceId;
  /** Nombre corto para menús, migas de pan y enlaces internos. */
  shortName: string;
  /** <title> sin la marca (la añade la plantilla del layout). */
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  highlight: string;
  intro: string;
  sections: LandingSection[];
  pricing?: {
    heading: string;
    intro: string;
    plans: PricingPlan[];
    note: string;
  };
  faqs: { question: string; answer: string }[];
}

export const landingPages: Record<LandingSlug, LandingPage> = {
  "diseno-web": {
    slug: "diseno-web",
    serviceId: "web",
    shortName: "Diseño web",
    metaTitle: "Diseño de páginas web en Pozoblanco y Córdoba",
    metaDescription:
      "Diseño de páginas web a medida para negocios de Pozoblanco, Los Pedroches y Córdoba: rápidas, adaptadas al móvil y preparadas para Google. Dominio, hosting y correo incluidos.",
    eyebrow: "Diseño web · Pozoblanco y Córdoba",
    h1: "Diseño de páginas web para negocios de",
    highlight: "Pozoblanco y Córdoba",
    intro:
      "Hacemos páginas web a medida que cargan rápido, se ven perfectas en el móvil y están preparadas desde el primer día para aparecer en Google. Y nos ocupamos de todo lo técnico: dominio, hosting, correo profesional y mantenimiento.",
    sections: [
      {
        heading: "Una página web pensada para conseguir clientes",
        paragraphs: [
          "Una web bonita no sirve de mucho si nadie la encuentra o si tarda tanto en cargar que el cliente se va antes de verla. Por eso diseñamos cada página web con tres objetivos: que cargue en menos de 2,5 segundos, que se lea y se use cómodamente en el móvil y que deje claro en pocos segundos qué ofreces y cómo contactar contigo.",
          "No usamos plantillas genéricas cargadas de plugins. Construimos la web con tecnología moderna (Next.js y React), la misma que usan grandes empresas, para que sea rápida, segura y fácil de ampliar cuando tu negocio crezca.",
        ],
      },
      {
        heading: "Qué incluye tu página web",
        bullets: [
          "Diseño a medida adaptado a tu marca y a tu tipo de cliente",
          "Versión móvil impecable: la mayoría de tus visitas llegarán desde el teléfono",
          "Textos orientados a las búsquedas reales de tus clientes en Google",
          "Formulario de contacto, botón de llamada y enlace a WhatsApp",
          "SEO técnico de base: títulos, datos estructurados, sitemap y velocidad",
          "Alta en Google Search Console y medición con Google Analytics",
          "Cumplimiento legal: aviso legal, privacidad y cookies (RGPD)",
        ],
      },
      {
        heading: "Para qué negocios hacemos páginas web",
        paragraphs: [
          "Trabajamos sobre todo con negocios locales y profesionales que quieren que les encuentren en Google: comercios, bares y restaurantes, alojamientos rurales, clínicas, talleres, asesorías, despachos, empresas de servicios y productores agroalimentarios de Los Pedroches y la provincia de Córdoba.",
          "Si ya tienes una web antigua, lenta o que no se ve bien en el móvil, la rediseñamos conservando lo que ya funciona en Google para no perder posiciones.",
        ],
      },
      {
        heading: "Dominio, hosting y correo profesional: nos encargamos de todo",
        paragraphs: [
          "Registramos o trasladamos tu dominio (siempre a tu nombre), alojamos la web en servidores rápidos, configuramos el certificado de seguridad (https) y te creamos un correo profesional del tipo tunombre@tunegocio.es.",
          "Después nos ocupamos del mantenimiento: actualizaciones, copias de seguridad y pequeños cambios de contenido. Tú no tienes que tocar nada técnico ni hablar con cinco proveedores distintos.",
        ],
      },
    ],
    pricing: {
      heading: "¿Cuánto cuesta una página web?",
      intro:
        "El precio de una página web depende del número de secciones, de si necesitas blog, reservas o tienda online y de cuánto contenido hay que preparar. Estos son nuestros formatos más habituales:",
      // TODO(Javier): rellenar los precios "desde" en `from` cuando los tengas definidos.
      plans: [
        {
          name: "Web de presentación",
          description: "Para negocios y profesionales que necesitan una web clara y rápida.",
          from: null,
          includes: ["Hasta 5 secciones", "Diseño a medida y versión móvil", "Formulario, llamada y WhatsApp", "SEO técnico de base"],
        },
        {
          name: "Web corporativa",
          description: "Para empresas con varios servicios, zonas o contenidos que posicionar.",
          from: null,
          includes: ["Páginas por servicio", "Blog o sección de noticias", "SEO on-page por página", "Integración con Google Business"],
        },
        {
          name: "Hosting y mantenimiento",
          description: "Para que tu web siga rápida, segura y al día sin que te preocupes.",
          from: null,
          period: "/mes",
          includes: ["Dominio, hosting y https", "Correo profesional", "Copias de seguridad", "Pequeños cambios de contenido"],
        },
      ],
      note: "Te damos un presupuesto cerrado y por escrito tras la auditoría gratuita, sin sorpresas.",
    },
    faqs: [
      {
        question: "¿Cuánto se tarda en hacer una página web?",
        answer:
          "Una web de presentación suele estar lista en 2 a 4 semanas desde que tenemos los textos y las fotos. Una web corporativa con varias páginas, entre 4 y 8 semanas.",
      },
      {
        question: "¿La página web será mía?",
        answer:
          "Sí. El dominio se registra a tu nombre y el diseño, el código y los contenidos son tuyos. Si algún día quieres cambiar de proveedor, te lo entregamos todo.",
      },
      {
        question: "¿Podré cambiar textos o fotos yo mismo?",
        answer:
          "Los cambios pequeños de textos y fotos están incluidos en el mantenimiento. Si prefieres poder editar tú mismo, lo planteamos así desde el principio del proyecto.",
      },
      {
        question: "¿Qué necesito tener preparado para empezar?",
        answer:
          "Basta con que nos cuentes a qué te dedicas y qué quieres conseguir. Los textos los preparamos contigo y, si no tienes buenas fotos, te orientamos para hacerlas.",
      },
      {
        question: "Ya tengo web, ¿podéis mejorarla en lugar de hacerla nueva?",
        answer:
          "Sí. Primero la auditamos gratis: a veces basta con mejorar la velocidad, los textos y el SEO; otras veces compensa rehacerla. Te lo decimos con datos.",
      },
    ],
  },

  seo: {
    slug: "seo",
    serviceId: "seo",
    shortName: "Posicionamiento SEO",
    metaTitle: "Posicionamiento SEO en Córdoba y Pozoblanco",
    metaDescription:
      "Posicionamiento SEO para negocios de Córdoba, Pozoblanco y Los Pedroches: auditoría técnica, SEO local y contenidos para aparecer en Google cuando te buscan. Auditoría gratuita.",
    eyebrow: "SEO · Córdoba y Pozoblanco",
    h1: "Posicionamiento SEO para negocios de",
    highlight: "Córdoba y Pozoblanco",
    intro:
      "Hacemos que tu negocio aparezca en Google cuando tus clientes buscan lo que ofreces, tanto en Pozoblanco y Los Pedroches como en Córdoba capital y el resto de España. Con auditoría técnica, SEO local y decisiones basadas en datos reales.",
    sections: [
      {
        heading: "Por qué tu negocio no sale en Google",
        paragraphs: [
          "Casi siempre es una mezcla de tres cosas: problemas técnicos (la web es lenta, no se ve bien en el móvil o Google no la indexa bien), textos que no responden a lo que la gente busca y poca autoridad (pocas reseñas, pocos enlaces y datos de contacto distintos en cada sitio).",
          "El posicionamiento web consiste en arreglar esas tres patas en el orden correcto. Empezamos por lo que más rápido se nota y medimos cada cambio en Google Search Console.",
        ],
      },
      {
        heading: "Qué hacemos en nuestro servicio de SEO",
        bullets: [
          "Auditoría SEO técnica: velocidad, versión móvil, indexación y errores",
          "Estudio de palabras clave: qué busca tu cliente y con qué volumen",
          "Optimización de títulos, textos y estructura de cada página",
          "Datos estructurados para resultados enriquecidos (estrellas, horarios, preguntas frecuentes)",
          "SEO local: Google Maps, ficha de Google Business y directorios",
          "Enlaces locales de calidad: asociaciones, medios y proveedores",
          "Informe mensual claro: visitas, llamadas y posiciones, sin tecnicismos",
        ],
      },
      {
        heading: "SEO local: aparecer en tu zona",
        paragraphs: [
          "Cuando alguien busca \"fontanero en Pozoblanco\" o \"restaurante cerca de mí\", Google muestra primero un mapa con tres negocios. Entrar en ese bloque es lo que más llamadas genera para un negocio local, y depende sobre todo de tu ficha de Google Business, de tus reseñas y de que tu web refuerce tu ubicación.",
          "Trabajamos el SEO local en Pozoblanco, en los pueblos de Los Pedroches y en Córdoba capital, y lo combinamos con SEO orgánico si también vendes o captas clientes en el resto de España.",
        ],
      },
      {
        heading: "Decisiones basadas en datos",
        paragraphs: [
          "Venimos de la ingeniería de datos, y se nota en la forma de trabajar: cada mes revisamos en Search Console y Analytics qué búsquedas te traen visitas, cuáles están a punto de entrar en la primera página y qué páginas convierten. Así sabemos dónde invertir el esfuerzo y tú sabes qué estás pagando.",
        ],
      },
    ],
    pricing: {
      heading: "¿Cuánto cuesta el posicionamiento SEO?",
      intro:
        "Depende de la competencia de tu sector y de tu zona: no cuesta lo mismo posicionar un negocio en Pozoblanco que competir en Córdoba capital. Trabajamos así:",
      // TODO(Javier): rellenar los precios "desde" en `from` cuando los tengas definidos.
      plans: [
        {
          name: "Auditoría SEO",
          description: "Diagnóstico de tu web y tu presencia en Google con las prioridades.",
          from: 0,
          includes: ["Velocidad y versión móvil", "Indexación y errores", "Ficha de Google Business", "Comparativa con tu competencia"],
        },
        {
          name: "SEO local",
          description: "Para negocios que captan clientes en su localidad o comarca.",
          from: null,
          period: "/mes",
          includes: ["Optimización de Google Business", "SEO on-page local", "Reseñas y directorios", "Informe mensual"],
        },
        {
          name: "SEO local + orgánico",
          description: "Para competir en Córdoba capital o en búsquedas de toda España.",
          from: null,
          period: "/mes",
          includes: ["Todo lo del SEO local", "Estrategia de contenidos", "Enlaces de calidad", "Seguimiento de posiciones"],
        },
      ],
      note: "Sin permanencias largas: el SEO tiene que demostrar resultados mes a mes.",
    },
    faqs: [
      {
        question: "¿Cuánto tarda en notarse el SEO?",
        answer:
          "Las mejoras en Google Maps y búsquedas locales suelen notarse en semanas. El SEO orgánico en búsquedas competitivas, como las de Córdoba capital, necesita entre 3 y 6 meses.",
      },
      {
        question: "¿Garantizáis el primer puesto en Google?",
        answer:
          "No, y desconfía de quien lo haga: nadie controla el algoritmo de Google. Lo que sí garantizamos es un trabajo medible, con objetivos claros y un informe mensual de la evolución.",
      },
      {
        question: "¿Qué diferencia hay entre SEO y Google Ads?",
        answer:
          "Con Google Ads pagas por cada clic y dejas de aparecer cuando dejas de pagar. El SEO cuesta más tiempo, pero las visitas que consigue no se pagan una a una y se mantienen.",
      },
      {
        question: "¿Necesito una web nueva para hacer SEO?",
        answer:
          "No siempre. Si tu web es razonablemente rápida y está bien construida, la optimizamos. Si tiene problemas técnicos graves, te lo diremos en la auditoría.",
      },
      {
        question: "¿Trabajáis el SEO de negocios fuera de Córdoba?",
        answer:
          "Sí. Atendemos en persona en Pozoblanco, Los Pedroches y la provincia de Córdoba, y trabajamos en remoto con negocios de toda España.",
      },
    ],
  },

  "google-business": {
    slug: "google-business",
    serviceId: "google-business",
    shortName: "Google Business Profile",
    metaTitle: "Google Business Profile y SEO local en Pozoblanco",
    metaDescription:
      "Alta, verificación y optimización de tu ficha de Google Business Profile en Pozoblanco y Los Pedroches para aparecer en Google Maps y conseguir más llamadas y visitas.",
    eyebrow: "Google Maps · Pozoblanco y Los Pedroches",
    h1: "Aparece en Google Maps cuando te buscan en",
    highlight: "Pozoblanco y Los Pedroches",
    intro:
      "Creamos, verificamos y optimizamos tu ficha de Google Business Profile para que tu negocio salga en Google Maps y en el mapa de resultados cuando alguien busca lo que ofreces en Pozoblanco, en Los Pedroches o en Córdoba.",
    sections: [
      {
        heading: "Por qué tu ficha de Google es tan importante",
        paragraphs: [
          "Para un negocio local, la ficha de Google suele traer más llamadas que la propia web. Es lo primero que ve un cliente al buscar tu nombre o tu servicio: horario, reseñas, fotos, cómo llegar y botón de llamada.",
          "Una ficha incompleta, sin reseñas recientes o con datos desactualizados hace que Google muestre a tu competencia antes que a ti, aunque tu negocio sea mejor.",
        ],
      },
      {
        heading: "Qué hacemos con tu ficha de Google Business",
        bullets: [
          "Alta y verificación de la ficha (o recuperación si ya existe y no tienes acceso)",
          "Elección de categorías principal y secundarias, la clave para salir en el mapa",
          "Descripción, servicios, productos, horarios y zona de servicio optimizados",
          "Fotos reales del negocio y publicaciones periódicas",
          "Estrategia para conseguir más reseñas y respuesta profesional a cada una",
          "Mismos datos (nombre, dirección, teléfono) en web, Google y directorios",
          "Informe de llamadas, rutas y visitas a la web generadas desde la ficha",
        ],
      },
      {
        heading: "Cómo aparecer en Google Maps",
        paragraphs: [
          "Google ordena los negocios del mapa por tres factores: relevancia (que tu ficha encaje con lo que se busca), distancia (lo cerca que estás de quien busca) y prominencia (reseñas, enlaces y presencia en internet). La distancia no se puede cambiar; la relevancia y la prominencia, sí.",
          "Por eso combinamos la optimización de la ficha con una web que refuerce tu ubicación y tus servicios. Si además necesitas aparecer en búsquedas sin mapa, lo completamos con nuestro servicio de posicionamiento SEO.",
        ],
      },
      {
        heading: "Reseñas: la confianza que convierte búsquedas en clientes",
        paragraphs: [
          "Las reseñas influyen a la vez en tu posición en el mapa y en la decisión del cliente. Te ayudamos a pedirlas de forma sencilla (enlace directo y código QR) y a responder a todas, también a las negativas, con un tono profesional.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Qué es Google Business Profile?",
        answer:
          "Es el nombre actual de Google My Business: la ficha gratuita de tu negocio que aparece en Google Maps y en el buscador con tu horario, reseñas, fotos y datos de contacto.",
      },
      {
        question: "¿Puedo tener ficha si no tengo local abierto al público?",
        answer:
          "Sí. Si atiendes a domicilio o en remoto, se crea como negocio de zona de servicio: la dirección queda oculta y se indica la zona en la que trabajas.",
      },
      {
        question: "¿Cuánto tarda en verificarse la ficha?",
        answer:
          "Depende del método que asigne Google (vídeo, teléfono o carta). Lo normal es entre unos días y dos semanas. Te acompañamos durante todo el proceso.",
      },
      {
        question: "Mi ficha la creó otra persona, ¿se puede recuperar?",
        answer:
          "Sí. Google tiene un procedimiento para solicitar la propiedad de una ficha existente. Lo gestionamos por ti.",
      },
      {
        question: "¿Se pueden borrar las reseñas negativas?",
        answer:
          "Solo si incumplen las políticas de Google (spam, insultos, conflictos de interés). En los demás casos, una buena respuesta pública suele generar más confianza que no tener ninguna crítica.",
      },
    ],
  },

};

export const serviceLandingSlug: Record<ServiceId, LandingSlug> = {
  web: "diseno-web",
  seo: "seo",
  "google-business": "google-business",
};
