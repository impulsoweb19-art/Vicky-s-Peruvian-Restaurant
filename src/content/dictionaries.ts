/**
 * ============================================================================
 * TEXTOS DEL SITIO EN LOS DOS IDIOMAS
 * ============================================================================
 * Para cambiar cualquier texto visible, edítalo aquí. La estructura de `en`
 * y `es` es idéntica: si agregas una clave a uno, TypeScript te obliga a
 * agregarla al otro, así no se queda ningún texto sin traducir.
 *
 * Los datos que no dependen del idioma (precios, teléfono, dirección,
 * imágenes) están en `src/content/site.ts`.
 * ============================================================================
 */

import type { Lang } from "./site";

const en = {
  meta: {
    title: "Vicky's Peruvian Restaurant | Authentic Peruvian Food in Utah",
    description:
      "Family-run Peruvian kitchen: ceviche, lomo saltado, ají de gallina and more. Book a table or order delivery from Vicky's Peruvian Restaurant.",
    ogDescription:
      "Family recipes, fresh ingredients and the real taste of Peru. Book your table today.",
    keywords: [
      "peruvian restaurant",
      "peruvian food",
      "ceviche",
      "lomo saltado",
      "Utah",
      "Vicky's Peruvian Restaurant",
    ],
  },
  language: {
    label: "Language",
    switchTo: "Ver en español",
    current: "EN",
    other: "ES",
  },
  intro: {
    loading: "Vicky's · Loading experience",
    skip: "Loading Vicky's Peruvian Restaurant. Click to skip the intro.",
  },
  nav: {
    story: "Story",
    menu: "Menu",
    gallery: "Gallery",
    reviews: "Reviews",
    location: "Location",
    reserve: "Book a table",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    kicker: "Peruvian home cooking, straight to your table",
    title: "Authentic Peruvian flavor, in the heart of Utah",
    subtitle:
      "Family recipes, fresh ingredients and the same care as always — from our kitchen to your table.",
    ctaReserve: "Book a table",
    ctaMenu: "See the menu",
    imageAlt: "Steaming Peruvian dish freshly served at Vicky's Peruvian Restaurant",
  },
  story: {
    kicker: "Our story",
    heading: "A kitchen that started at home, long before it was a restaurant",
    paragraphs: [
      "Vicky's grew out of the recipes cooked at home on Sundays: the same ceviche, the same slow-simmered base for the ají de gallina, the same Peruvian patience for doing things properly. [TO COMPLETE: 2-4 lines about who Vicky is, why she opened the restaurant, and what makes it different.]",
      "Every plate that leaves this kitchen carries the same care it always has: fresh ingredients, traditional Peruvian technique, and the love of a family that cooks for its own.",
    ],
    imageAlt: "The family kitchen at Vicky's, preparing Peruvian dishes",
    stats: {
      recipes: "Family recipes",
      years: "Years of tradition",
      signature: "Signature dishes",
    },
  },
  menu: {
    kicker: "Featured menu",
    heading: "Dishes that taste like home",
    subheading:
      "A selection of our classics. The full menu has plenty more to discover.",
    all: "All",
    categories: {
      starters: "Starters",
      ceviches: "Ceviches",
      criollos: "Criollos",
      drinks: "Drinks",
    },
    fullMenu: "See the full menu (PDF)",
  },
  gallery: {
    kicker: "Gallery",
    heading: "Moments served with care",
    close: "Close",
    previous: "Previous image",
    next: "Next image",
    viewer: "Image viewer",
    view: "View image",
    alts: {
      dining: "Our dining room",
      kitchen: "In the kitchen",
      table: "A table set and ready",
      dish: "Close-up of a dish",
      team: "Our team",
      ambience: "The restaurant's atmosphere",
    },
  },
  reviews: {
    kicker: "What our guests say",
    heading: "Google reviews",
    basedOn: "Based on {count}+ Google reviews",
    seeAll: "Read all reviews",
  },
  location: {
    kicker: "Visit us",
    heading: "We'll be waiting for you at Vicky's",
    address: "Address",
    phone: "Phone",
    hours: "Opening hours",
    directions: "Get directions",
    call: "Call now",
    closed: "Closed",
    mapTitle: "Map showing the location of Vicky's Peruvian Restaurant",
    days: {
      monday: "Monday",
      tuesday: "Tuesday",
      wednesday: "Wednesday",
      thursday: "Thursday",
      friday: "Friday",
      saturday: "Saturday",
      sunday: "Sunday",
    },
  },
  reservation: {
    kicker: "Reservations",
    heading: "Save your table",
    intro:
      "Tell us when you're coming and we'll have everything ready. For large groups or events, message us directly on WhatsApp.",
    deliveryIntro: "Prefer delivery?",
    form: {
      name: "Full name",
      namePlaceholder: "Your name",
      phone: "Phone",
      guests: "Guests",
      date: "Date",
      time: "Time",
      notes: "Notes (optional)",
      notesPlaceholder: "Allergies, special occasion, etc.",
      submit: "Confirm reservation",
      submitting: "Sending...",
    },
    errors: {
      name: "Please tell us your name",
      phone: "Enter a valid phone number",
      date: "Pick a date",
      time: "Pick a time",
      guestsMin: "At least 1 guest",
      guestsMax: "For groups of 20+ please message us on WhatsApp",
    },
    success: {
      title: "Thank you, {name}!",
      body: "We received your request for {date} at {time}, for {guests} guest(s). We'll confirm shortly at {phone}.",
      again: "Make another reservation",
    },
  },
  footer: {
    tagline: "Authentic Peruvian flavor, made by hand, by family.",
    sitemap: "Site map",
    contact: "Contact",
    reservations: "Reservations",
    rights: "All rights reserved.",
    madeWith: "Made with Peruvian love.",
    facebook: "Vicky's on Facebook",
    instagram: "Vicky's on Instagram",
  },
  whatsapp: "Message us on WhatsApp",
};

/**
 * El inglés define la FORMA del diccionario; el español debe calzar con ella.
 * (Por eso `en` no lleva `as const`: si lo llevara, TypeScript exigiría que el
 * español repitiera literalmente los mismos textos en inglés.)
 */
export type Dictionary = typeof en;

const es: Dictionary = {
  meta: {
    title: "Vicky's Peruvian Restaurant | Cocina peruana auténtica en Utah",
    description:
      "Cocina peruana familiar y auténtica: ceviche, lomo saltado, ají de gallina y más. Reserva tu mesa o pide a domicilio en Vicky's Peruvian Restaurant.",
    ogDescription:
      "Recetas de familia, ingredientes frescos y el sabor real del Perú. Reserva tu mesa hoy.",
    keywords: [
      "restaurante peruano",
      "comida peruana",
      "ceviche",
      "lomo saltado",
      "Utah",
      "Vicky's Peruvian Restaurant",
    ],
  },
  language: {
    label: "Idioma",
    switchTo: "View in English",
    current: "ES",
    other: "EN",
  },
  intro: {
    loading: "Vicky's · Cargando experiencia",
    skip: "Cargando Vicky's Peruvian Restaurant. Haz clic para saltar la introducción.",
  },
  nav: {
    story: "Historia",
    menu: "Menú",
    gallery: "Galería",
    reviews: "Reseñas",
    location: "Ubicación",
    reserve: "Reservar",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
  },
  hero: {
    kicker: "Cocina peruana de la casa a tu mesa",
    title: "Sabor peruano auténtico, en el corazón de Utah",
    subtitle:
      "Recetas de familia, ingredientes frescos y el mismo cariño de siempre — desde nuestra cocina hasta tu mesa.",
    ctaReserve: "Reservar mesa",
    ctaMenu: "Ver menú",
    imageAlt: "Plato peruano humeante recién servido en Vicky's Peruvian Restaurant",
  },
  story: {
    kicker: "Nuestra historia",
    heading: "Una cocina que empezó en casa, antes de ser un restaurante",
    paragraphs: [
      "Vicky's nació de las recetas que se cocinaban en casa los domingos: el mismo ceviche, el mismo aderezo lento para el ají de gallina, la misma paciencia peruana para hacer las cosas bien. [COMPLETAR: contar en 2-4 líneas quién es Vicky, por qué empezó el restaurante y qué lo hace distinto.]",
      "Cada plato que sale de esta cocina lleva el mismo cuidado de siempre: ingredientes frescos, técnica peruana tradicional, y el cariño de una familia que cocina para la suya.",
    ],
    imageAlt: "La cocina familiar de Vicky's, preparando platos peruanos",
    stats: {
      recipes: "Recetas familiares",
      years: "Años de tradición",
      signature: "Platos bandera",
    },
  },
  menu: {
    kicker: "Menú destacado",
    heading: "Platos que llevan el sabor de casa",
    subheading:
      "Una selección de nuestros clásicos. La carta completa tiene muchos más para descubrir.",
    all: "Todos",
    categories: {
      starters: "Entradas",
      ceviches: "Ceviches",
      criollos: "Criollos",
      drinks: "Bebidas",
    },
    fullMenu: "Ver menú completo (PDF)",
  },
  gallery: {
    kicker: "Galería",
    heading: "Momentos servidos con cariño",
    close: "Cerrar",
    previous: "Imagen anterior",
    next: "Imagen siguiente",
    viewer: "Visor de imágenes",
    view: "Ver imagen",
    alts: {
      dining: "Nuestro salón",
      kitchen: "En la cocina",
      table: "Una mesa servida",
      dish: "Detalle de un plato",
      team: "Nuestro equipo",
      ambience: "El ambiente del restaurante",
    },
  },
  reviews: {
    kicker: "Lo que dicen nuestros clientes",
    heading: "Reseñas de Google",
    basedOn: "Basado en {count}+ reseñas en Google",
    seeAll: "Ver todas las reseñas",
  },
  location: {
    kicker: "Visítanos",
    heading: "Te esperamos en Vicky's",
    address: "Dirección",
    phone: "Teléfono",
    hours: "Horario",
    directions: "Cómo llegar",
    call: "Llamar ahora",
    closed: "Cerrado",
    mapTitle: "Mapa con la ubicación de Vicky's Peruvian Restaurant",
    days: {
      monday: "Lunes",
      tuesday: "Martes",
      wednesday: "Miércoles",
      thursday: "Jueves",
      friday: "Viernes",
      saturday: "Sábado",
      sunday: "Domingo",
    },
  },
  reservation: {
    kicker: "Reservas",
    heading: "Guárdanos tu mesa",
    intro:
      "Cuéntanos cuándo vienes y preparamos todo para recibirte. Para grupos grandes o eventos, escríbenos directo por WhatsApp.",
    deliveryIntro: "¿Prefieres pedir a domicilio?",
    form: {
      name: "Nombre completo",
      namePlaceholder: "Tu nombre",
      phone: "Teléfono",
      guests: "Personas",
      date: "Fecha",
      time: "Hora",
      notes: "Notas (opcional)",
      notesPlaceholder: "Alergias, ocasión especial, etc.",
      submit: "Confirmar reserva",
      submitting: "Enviando...",
    },
    errors: {
      name: "Cuéntanos tu nombre",
      phone: "Ingresa un teléfono válido",
      date: "Elige una fecha",
      time: "Elige una hora",
      guestsMin: "Mínimo 1 persona",
      guestsMax: "Para grupos de 20+ escríbenos por WhatsApp",
    },
    success: {
      title: "¡Gracias, {name}!",
      body: "Recibimos tu solicitud para el {date} a las {time}, para {guests} persona(s). Te confirmaremos muy pronto al {phone}.",
      again: "Hacer otra reserva",
    },
  },
  footer: {
    tagline: "Sabor peruano auténtico, hecho con las manos de la familia.",
    sitemap: "Mapa del sitio",
    contact: "Contacto",
    reservations: "Reservas",
    rights: "Todos los derechos reservados.",
    madeWith: "Hecho con cariño peruano.",
    facebook: "Vicky's en Facebook",
    instagram: "Vicky's en Instagram",
  },
  whatsapp: "Escríbenos por WhatsApp",
};

export const dictionaries: Record<Lang, Dictionary> = { en, es };

export function getDictionary(lang: Lang): Dictionary {
  return dictionaries[lang];
}

/**
 * Rellena los huecos {clave} de una plantilla de texto.
 * Se usan plantillas en vez de funciones porque el diccionario viaja del
 * servidor al cliente, y React no permite pasar funciones en ese cruce.
 */
export function fill(
  template: string,
  values: Record<string, string | number>
): string {
  return template.replace(/\{(\w+)\}/g, (match, key) =>
    key in values ? String(values[key]) : match
  );
}
