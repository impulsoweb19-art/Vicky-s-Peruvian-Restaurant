/**
 * ============================================================================
 * DATOS DEL NEGOCIO — VICKY'S PERUVIAN RESTAURANT
 * ============================================================================
 * Aquí vive todo lo que NO cambia entre idiomas: dirección, teléfono,
 * horarios, precios, redes sociales y rutas de las imágenes.
 *
 * Los TEXTOS traducibles (títulos, descripciones, botones, nombres de los
 * platos) están en `src/content/dictionaries.ts`, separados por idioma.
 *
 * Todo lo marcado con 🔴 PLACEHOLDER debe reemplazarse por el dato real
 * antes de publicar el sitio.
 * ============================================================================
 */

export const LANGS = ["en", "es"] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = "en";

export function isLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value);
}

/** Claves de los días. Sus nombres traducidos están en dictionaries.ts */
export const DAY_KEYS = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;
export type DayKey = (typeof DAY_KEYS)[number];

/** Nombres en inglés que exige schema.org para openingHoursSpecification */
export const SCHEMA_DAY: Record<DayKey, string> = {
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
};

export type OpeningHours =
  | { day: DayKey; closed: true }
  | { day: DayKey; closed?: false; opens: string; closes: string };

export const business = {
  name: "Vicky's Peruvian Restaurant",
  shortName: "Vicky's",
  // 🔴 PLACEHOLDER — confirmar ciudad/estado exactos.
  city: "Utah",
  // 🔴 PLACEHOLDER — dirección exacta (ver el enlace de Google Maps del negocio).
  address: {
    street: "[Dirección exacta pendiente]",
    city: "[Ciudad]",
    state: "UT",
    zip: "[00000]",
    full: "[Dirección exacta pendiente], Utah, USA",
  },
  // 🔴 PLACEHOLDER — número de teléfono / WhatsApp real.
  phone: {
    display: "(000) 000-0000",
    tel: "+10000000000",
    whatsapp: "+10000000000",
  },
  email: "info@vickysutah.com",
  // 🔴 PLACEHOLDER — confirmar el horario real día por día.
  // Formato de 24h no: se usa el mismo texto que ve el visitante.
  hours: [
    { day: "monday", closed: true },
    { day: "tuesday", opens: "11:00 AM", closes: "8:30 PM" },
    { day: "wednesday", opens: "11:00 AM", closes: "8:30 PM" },
    { day: "thursday", opens: "11:00 AM", closes: "8:30 PM" },
    { day: "friday", opens: "11:00 AM", closes: "9:00 PM" },
    { day: "saturday", opens: "11:00 AM", closes: "9:00 PM" },
    { day: "sunday", opens: "11:00 AM", closes: "8:00 PM" },
  ] satisfies OpeningHours[],
  social: {
    facebook: "https://www.facebook.com/vickysutah",
    instagram: "https://www.instagram.com/vickysutah.official/",
    instagramHandle: "@vickysutah.official",
    googleMaps: "https://share.google/hkDicNIpjGIWvFZL4",
  },
  // 🔴 PLACEHOLDER — confirmar las plataformas de delivery que realmente usa.
  delivery: [
    { name: "DoorDash", url: "https://www.doordash.com" },
    { name: "Uber Eats", url: "https://www.ubereats.com" },
  ],
  // 🔴 PLACEHOLDER — confirmar los años de tradición reales.
  yearsOfTradition: 15,
};

export const MENU_CATEGORIES = [
  "starters",
  "ceviches",
  "criollos",
  "drinks",
] as const;
export type MenuCategory = (typeof MENU_CATEGORIES)[number];

export type MenuItem = {
  id: string;
  price: string;
  category: MenuCategory;
  image: string;
  featured?: boolean;
  en: { name: string; description: string };
  es: { name: string; description: string };
};

/**
 * 🔴 PLACEHOLDER — confirmar nombres, descripciones y precios reales.
 *
 * Las imágenes de /public/images son marcadores de posición generados con la
 * identidad de la marca (dicen "FOTO PENDIENTE"). Para poner una foto real:
 * guárdala en public/images con el MISMO nombre de archivo. No hay que tocar
 * nada más. (Si tras reemplazarla sigues viendo la vieja, borra la carpeta
 * .next y vuelve a compilar: Next cachea las imágenes optimizadas.)
 */
export const menu: MenuItem[] = [
  {
    id: "ceviche-clasico",
    price: "$18",
    category: "ceviches",
    image: "/images/ceviche-clasico.jpg",
    featured: true,
    en: {
      name: "Classic Ceviche",
      description:
        "Fresh catch of the day cured in leche de tigre with red onion, choclo corn and sweet potato.",
    },
    es: {
      name: "Ceviche Clásico",
      description:
        "Pescado fresco del día marinado en leche de tigre, cebolla morada, choclo y camote.",
    },
  },
  {
    id: "lomo-saltado",
    price: "$19",
    category: "criollos",
    image: "/images/lomo-saltado.jpg",
    featured: true,
    en: {
      name: "Lomo Saltado",
      description:
        "Wok-seared beef tenderloin with onion, tomato and soy, served with fries and rice.",
    },
    es: {
      name: "Lomo Saltado",
      description:
        "Lomo de res salteado al wok con cebolla, tomate y sillao, servido con papas fritas y arroz.",
    },
  },
  {
    id: "aji-de-gallina",
    price: "$17",
    category: "criollos",
    image: "/images/aji-de-gallina.jpg",
    featured: true,
    en: {
      name: "Ají de Gallina",
      description:
        "Shredded chicken in a creamy yellow chili sauce with walnuts and parmesan.",
    },
    es: {
      name: "Ají de Gallina",
      description:
        "Pechuga de pollo deshilachada en crema de ají amarillo, nueces y queso parmesano.",
    },
  },
  {
    id: "anticuchos",
    price: "$15",
    category: "starters",
    image: "/images/anticuchos.jpg",
    en: {
      name: "Anticuchos",
      description:
        "Beef heart skewers marinated in ají panca and spices, grilled, with golden potato and choclo.",
    },
    es: {
      name: "Anticuchos de Corazón",
      description:
        "Corazón de res marinado en ají panca y especias, a la parrilla, con papa dorada y choclo.",
    },
  },
  {
    id: "causa-limena",
    price: "$14",
    category: "starters",
    image: "/images/causa-limena.jpg",
    en: {
      name: "Causa Limeña",
      description:
        "Layers of yellow potato whipped with ají amarillo and lime, filled with chicken and avocado.",
    },
    es: {
      name: "Causa Limeña",
      description:
        "Capas de papa amarilla sazonada con ají amarillo y limón, rellena de pollo y palta.",
    },
  },
  {
    id: "chicharron",
    price: "$18",
    category: "criollos",
    image: "/images/chicharron.jpg",
    en: {
      name: "Pork Chicharrón",
      description:
        "Pork belly fried until crisp, with sweet potato, cancha corn and salsa criolla.",
    },
    es: {
      name: "Chicharrón de Cerdo",
      description:
        "Panceta de cerdo frita hasta quedar crocante, con camote, cancha y salsa criolla.",
    },
  },
  {
    id: "pisco-sour",
    price: "$12",
    category: "drinks",
    image: "/images/pisco-sour.jpg",
    en: {
      name: "Pisco Sour",
      description:
        "The Peruvian classic: pisco, lime, simple syrup, egg white and a dash of bitters.",
    },
    es: {
      name: "Pisco Sour",
      description:
        "El clásico coctel peruano: pisco, limón, jarabe de goma, clara de huevo y amargo de angostura.",
    },
  },
  {
    id: "chicha-morada",
    price: "$5",
    category: "drinks",
    image: "/images/chicha-morada.jpg",
    en: {
      name: "Chicha Morada",
      description:
        "Traditional purple corn drink with pineapple, cinnamon and clove. Non-alcoholic.",
    },
    es: {
      name: "Chicha Morada",
      description:
        "Bebida tradicional de maíz morado, piña, canela y clavo de olor. Sin alcohol.",
    },
  },
];

/**
 * 🔴 PLACEHOLDER — reemplazar por fotos reales del restaurante.
 * El texto alternativo de cada foto se traduce en dictionaries.ts (gallery.alts).
 */
export const gallery = [
  { src: "/images/galeria-1.jpg", altKey: "dining" },
  { src: "/images/galeria-2.jpg", altKey: "kitchen" },
  { src: "/images/galeria-3.jpg", altKey: "table" },
  { src: "/images/galeria-4.jpg", altKey: "dish" },
  { src: "/images/galeria-5.jpg", altKey: "team" },
  { src: "/images/galeria-6.jpg", altKey: "ambience" },
] as const;

export type GalleryAltKey = (typeof gallery)[number]["altKey"];

/**
 * 🔴 PLACEHOLDER — reemplazar por reseñas reales de Google.
 * Las reseñas se muestran tal cual las escribió el cliente, así que NO se
 * traducen: se deja el idioma original. Solo se traduce lo de alrededor.
 */
export const testimonials = [
  {
    name: "Cliente de Google",
    rating: 5,
    text: "El ceviche sabe exactamente como el de mi abuela en Lima. Porciones generosas y atención muy cálida.",
  },
  {
    name: "Google reviewer",
    rating: 5,
    text: "Best lomo saltado I've had outside of Peru. This is my new regular spot.",
  },
  {
    name: "Cliente de Google",
    rating: 5,
    text: "Ambiente familiar, comida increíble y precios justos. Totalmente recomendado.",
  },
  {
    name: "Google reviewer",
    rating: 4,
    text: "The ají de gallina was flawless. Coming back for the chicharrón next time.",
  },
];

// 🔴 PLACEHOLDER — actualizar con el rating y el número de reseñas reales.
export const googleRating = {
  average: 4.8,
  count: 250,
};
