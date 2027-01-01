// Structured content — Style Directory (owner-approved plan
// 2026-12-28, Style-Directory-Plan-2026-12-28.md). Mirrors the posts.ts
// data pattern: one entry per style with the shared (English) slug in
// both locales; ES pages live under /es/estilos/ via the ES_SLUGS map
// in ui.ts.
//
// STATUS RULE (owner decision 2026-12-28, "Option B + roadmap"):
//   live      → renders as a clickable card on the hub + has a page
//   roadmap   → renders on the hub ONLY as a plain-text roadmap item
//               (no link, no button, no placeholder page)
//   inventory → renders NOWHERE; data only, until its page ships
// Shipping a style page = write its `page` content + flip status to
// 'live'. Never create a placeholder page for an unbuilt style.
//
// HARD RULES for every string in this file: no prices (the price FAQ
// answers "call for prices" only), call-only booking, no dreadlock /
// locs content, no hair-coloring mentions, no customer-facing email,
// WhatsApp is Shop 1 only, ES copy uses "degradado" (never
// "desvanecido"), stock photos are illustrative only (alt text
// describes the scene, never the shops' own work).

import type { LocalizedString } from './locations';

export type StyleStatus = 'live' | 'roadmap' | 'inventory';
export type StyleCategoryId =
  | 'fades'
  | 'tapers'
  | 'classic-modern'
  | 'beard-styles'
  | 'kids'
  | 'fixes';
export type HairType = 'straight' | 'wavy' | 'curly' | 'textured';
export type TopLength = 'short' | 'medium' | 'long';
export type Upkeep = 'low' | 'medium' | 'high';

export interface StyleCardLocale {
  name: string;
  oneLiner: string;
}

export interface StylePageLocale {
  title: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  glance: { label: string; value: string }[];
  headings: {
    whatItIs: string;
    whoItSuits: string;
    lasts: string;
    script: string;
    howWeCut: string;
    variations: string;
    faq: string;
    book: string;
  };
  whatItIs: string[];
  whoItSuits: string[];
  lasts: string[];
  /** Link line appended after the lasts paragraphs → how-often post:
      lastsBlogLead + <a lastsBlogLabel> + '.'. */
  lastsBlogLead: string;
  lastsBlogLabel: string;
  script: string[];
  howWeCut: string[];
  /** §7 closing paragraph, split around the service link:
      lead + <a serviceName> + tail. */
  serviceLead: string;
  serviceName: string;
  serviceTail: string;
  variations: { name: string; note: string }[];
  faqs: { q: string; a: string }[];
  /** §10 shop-block extras. */
  whatsappNote: string;
  directionsLabel: string;
  /** §10 closing line, split around the hub link:
      closingLead + <a closingLinkLabel> + closingTail. */
  closingLead: string;
  closingLinkLabel: string;
  closingTail: string;
}

export interface StyleEntry {
  _id: string;
  slug: string;
  category: StyleCategoryId;
  status: StyleStatus;
  /** Filter tags. Empty array = not applicable (beard styles). */
  hairTypes: HairType[];
  topLength: TopLength[];
  upkeep: Upkeep;
  lastsWeeks?: string;
  /** Processed site image (live pages): /images/<family>.webp */
  photo?: string;
  imageAlt?: LocalizedString;
  secondaryImage?: string;
  secondaryAlt?: LocalizedString;
  /** blog-images library source filename (photo mapping of record). */
  photoSource?: string;
  /** Services-page group anchor this style belongs to. */
  serviceAnchor?: string;
  locales: { en: StyleCardLocale; es: StyleCardLocale };
  page?: { en: StylePageLocale; es: StylePageLocale };
}

/* ——— Categories (hub sections, in hub order) ——— */

export interface StyleCategory {
  id: StyleCategoryId;
  heading: LocalizedString;
  description: LocalizedString;
}

export const styleCategories: StyleCategory[] = [
  {
    id: 'fades',
    heading: { en: 'Fades', es: 'Degradados (fades)' },
    description: {
      en: 'A fade blends the sides from short to shorter — down to the skin if you want it — with no hard line where the length changes. The only real choice is where the fade starts: low around the ears, mid at the temples, or high above them. Lower starts look softer and keep more hair; higher starts look sharper and grow out faster. Every fade we cut is finished with a clean neckline.',
      es: 'Un degradado mezcla los lados de corto a más corto — hasta la piel si así lo quieres — sin ninguna línea marcada donde cambia el largo. La única decisión real es dónde empieza el degradado: bajo, alrededor de las orejas; medio, a la altura de las sienes; o alto, por encima de ellas. Los comienzos bajos se ven más suaves y conservan más cabello; los altos se ven más definidos y crecen más rápido. Todo degradado que hacemos termina con la nuca limpia.',
    },
  },
  {
    id: 'tapers',
    heading: { en: 'Tapers', es: 'Tapers' },
    description: {
      en: 'A taper cleans up only the edges — the sideburns and the neckline — and keeps real hair on the sides. It’s the cut for men who want to look sharp without a fade: professional, natural, and the slowest of all our cuts to grow out. The low taper fade is the most-requested cut of 2026 for exactly that reason.',
      es: 'Un taper limpia solo los bordes — las patillas y la nuca — y conserva cabello de verdad en los lados. Es el corte para quien quiere verse definido sin un degradado completo: profesional, natural y el que más tarda en crecer de todos nuestros cortes. El degradado taper bajo es el corte más pedido de 2026 exactamente por eso.',
    },
  },
  {
    id: 'classic-modern',
    heading: { en: 'Classic & Modern Cuts', es: 'Cortes clásicos y modernos' },
    description: {
      en: 'The scissor-and-clipper cuts that never leave the menu: buzz cuts, crew cuts, crops, side parts, pompadours — and the modern names our clients ask for, like the Edgar and the modern mullet. Some need length on top and two minutes of styling; some need nothing at all. Each guide says honestly which is which.',
      es: 'Los cortes de tijera y máquina que nunca salen del menú: rapados, crew, crop, raya lateral, pompadour — y los nombres modernos que nuestros clientes piden, como el Edgar y el mullet moderno. Algunos necesitan largo arriba y dos minutos de peinado; otros no necesitan nada. Cada guía dice con honestidad cuál es cuál.',
    },
  },
  {
    id: 'beard-styles',
    heading: { en: 'Beard Styles', es: 'Estilos de barba' },
    description: {
      en: 'A beard trim keeps your length tidy; beard shaping sculpts the cheek line, the neckline and the bulk to your face — a different service, and the one that makes a beard look deliberate. From a full beard to a goatee to clean stubble, every beard style here is finished with straight-razor detail work.',
      es: 'Un arreglo de barba mantiene tu largo ordenado; el perfilado esculpe la línea de las mejillas, el cuello y el volumen según tu cara — un servicio diferente, y el que hace que una barba se vea intencional. Desde la barba completa hasta la perilla y la barba de pocos días, todo estilo de barba aquí se termina con detalle a navaja clásica.',
    },
  },
  {
    id: 'kids',
    heading: { en: 'Kids', es: 'Niños' },
    description: {
      en: 'Kids’ cuts get the same menu as the grown-ups — fades, tapers and classic cuts — in a patient chair, at the child’s pace. First haircuts, school-ready fades, and father-and-son visits in side-by-side chairs. Quiet weekday mornings are the calmest time to bring a little one in.',
      es: 'Los cortes para niños tienen el mismo menú que los adultos — degradados, taper y cortes clásicos — en una silla paciente, al ritmo del niño. Primeros cortes, degradados listos para la escuela y visitas de padre e hijo en sillas lado a lado. Las mañanas tranquilas entre semana son el momento más calmado para traer a los pequeños.',
    },
  },
  {
    id: 'fixes',
    heading: { en: 'Fixes & Special Cases', es: 'Correcciones y casos especiales' },
    description: {
      en: 'The honest-advice section: a line-up to make any cut look new again, designs cut to your photo, the cuts that work with a receding hairline or thinning hair instead of against it, curly cuts done for the curl pattern, and corrective cuts when someone else got it wrong. No treatments, no promises we can’t keep — just the right cut.',
      es: 'La sección de consejos honestos: un delineado para que cualquier corte se vea nuevo otra vez, diseños cortados según tu foto, los cortes que trabajan con tus entradas o tu cabello fino en vez de contra ellos, cortes para rizos hechos para tu patrón de rizo, y cortes correctivos cuando otro lugar lo hizo mal. Sin tratamientos ni promesas que no podamos cumplir — solo el corte correcto.',
    },
  },
];

/* ——— Hub chrome (both locales) ——— */

export const styleHub = {
  seoTitle: {
    en: 'Men’s Haircut & Style Directory in Orlando — New Barbershop',
    es: 'Directorio de cortes y estilos para hombre en Orlando — New Barbershop',
  } as LocalizedString,
  metaDescription: {
    en: 'Every cut we do, explained: fades, tapers, classic cuts, beard styles and kids’ cuts in Orlando — what each style is, who it suits and what to ask for. Call (407) 470-4846.',
    es: 'Todos los cortes que hacemos, explicados: degradados, taper, cortes clásicos, estilos de barba y cortes para niños en Orlando — qué es cada estilo y qué pedir. Llama al (407) 470-4846.',
  } as LocalizedString,
  h1: {
    en: 'Men’s Haircut & Style Directory — Orlando',
    es: 'Directorio de cortes y estilos para hombre — Orlando',
  } as LocalizedString,
  intro: {
    en: 'The cuts we do, explained one style at a time: what the style is, who it suits, how long it stays sharp, and the exact words to say in the chair. We’re adding new style guides every week — pick your cut here, then call either shop and ask for it by name. Walk-ins are always welcome, and our barbers work in English and Spanish.',
    es: 'Los cortes que hacemos, explicados estilo por estilo: qué es el estilo, a quién le queda bien, cuánto tiempo se mantiene definido y las palabras exactas para pedirlo en la silla. Agregamos guías de estilos nuevas cada semana — elige tu corte aquí y luego llama a cualquiera de las dos barberías y pídelo por su nombre. Siempre aceptamos clientes sin cita, y nuestros barberos trabajan en español y en inglés.',
  } as LocalizedString,
  hero: '/images/style-hub-v1.webp',
  heroAlt: {
    en: 'Barber chairs and mirrors along the counter inside a barbershop',
    es: 'Sillas de barbero y espejos a lo largo del mostrador dentro de una barbería',
  } as LocalizedString,
  /* "Not sure what to ask for?" routing strip. */
  strip: {
    heading: { en: 'Not sure what to ask for?', es: '¿No sabes qué pedir?' } as LocalizedString,
    routes: [
      {
        q: { en: 'Want it short and sharp on the sides?', es: '¿Lo quieres corto y definido en los lados?' } as LocalizedString,
        label: { en: 'Fades', es: 'Degradados' } as LocalizedString,
        anchor: 'fades',
      },
      {
        q: { en: 'Prefer to keep the sides covered?', es: '¿Prefieres conservar el cabello en los lados?' } as LocalizedString,
        label: { en: 'Tapers', es: 'Tapers' } as LocalizedString,
        anchor: 'tapers',
      },
      {
        q: { en: 'Growing a beard, or cleaning one up?', es: '¿Te estás dejando la barba, o quieres arreglarla?' } as LocalizedString,
        label: { en: 'Beard Styles', es: 'Estilos de barba' } as LocalizedString,
        anchor: 'beard-styles',
      },
      {
        q: { en: 'Bringing your son?', es: '¿Traes a tu hijo?' } as LocalizedString,
        label: { en: 'Kids', es: 'Niños' } as LocalizedString,
        anchor: 'kids',
      },
    ],
    blogQ: { en: 'Still deciding? Read', es: '¿Todavía decidiendo? Lee' } as LocalizedString,
    blogLabel: {
      en: 'Fade vs Taper: What’s the Difference?',
      es: 'Degradado vs taper: ¿cuál es la diferencia?',
    } as LocalizedString,
    blogSlug: 'blog/fade-vs-taper',
  },
  /* Filter bar labels (client-side only — see StyleIndexView). */
  filters: {
    category: { en: 'Category', es: 'Categoría' } as LocalizedString,
    hairType: { en: 'Hair type', es: 'Tipo de cabello' } as LocalizedString,
    topLength: { en: 'Length on top', es: 'Largo arriba' } as LocalizedString,
    upkeep: { en: 'Upkeep', es: 'Mantenimiento' } as LocalizedString,
    search: { en: 'Search by name', es: 'Buscar por nombre' } as LocalizedString,
    any: { en: 'All', es: 'Todos' } as LocalizedString,
    hair: {
      straight: { en: 'Straight', es: 'Liso' } as LocalizedString,
      wavy: { en: 'Wavy', es: 'Ondulado' } as LocalizedString,
      curly: { en: 'Curly', es: 'Rizado' } as LocalizedString,
      textured: { en: 'Textured', es: 'Texturizado' } as LocalizedString,
    } as Record<HairType, LocalizedString>,
    top: {
      short: { en: 'Short', es: 'Corto' } as LocalizedString,
      medium: { en: 'Medium', es: 'Medio' } as LocalizedString,
      long: { en: 'Long', es: 'Largo' } as LocalizedString,
    } as Record<TopLength, LocalizedString>,
    upkeepLevels: {
      low: { en: 'Low', es: 'Bajo' } as LocalizedString,
      medium: { en: 'Medium', es: 'Medio' } as LocalizedString,
      high: { en: 'High', es: 'Alto' } as LocalizedString,
    } as Record<Upkeep, LocalizedString>,
    empty: {
      en: 'No published guides match those filters yet — new guides land every week, and every cut is already on our chairs. Call either shop and ask for yours by name.',
      es: 'Todavía no hay guías publicadas que coincidan con esos filtros — cada semana llegan guías nuevas, y todos los cortes ya se hacen en nuestras sillas. Llama a cualquiera de las dos barberías y pide el tuyo por su nombre.',
    } as LocalizedString,
  },
  /* Card meta line under the one-liner. */
  cardMeta: {
    upkeep: { en: 'Upkeep', es: 'Mantenimiento' } as LocalizedString,
    lasts: { en: 'Stays sharp', es: 'Se mantiene definido' } as LocalizedString,
    weeks: { en: 'weeks', es: 'semanas' } as LocalizedString,
  },
  /* Roadmap section ("Styles we're adding next"). */
  roadmap: {
    heading: { en: 'Styles We’re Adding Next', es: 'Estilos que agregaremos pronto' } as LocalizedString,
    intro: {
      en: 'New guides land here every week. Don’t want to wait for the guide? Every one of these cuts is already on our chairs — just call and ask for it by name.',
      es: 'Cada semana llegan guías nuevas. ¿No quieres esperar la guía? Todos estos cortes ya se hacen en nuestras sillas — solo llama y pídelo por su nombre.',
    } as LocalizedString,
    bookingLine: {
      en: 'Guide coming soon. Want this cut? Call and book it today.',
      es: 'Guía próximamente. ¿Quieres este corte? Llama y reserva hoy.',
    } as LocalizedString,
  },
  /* Bottom block. */
  bottom: {
    heading: { en: 'Two shops, one standard.', es: 'Dos barberías, un mismo estándar.' } as LocalizedString,
    intro: {
      en: 'Every style in this directory is cut at both locations.',
      es: 'Todos los estilos de este directorio se cortan en ambas ubicaciones.',
    } as LocalizedString,
    hoursLine: {
      shop1: { en: 'Daily 8:00 AM – 10:30 PM', es: 'Todos los días 8:00 AM – 10:30 PM' } as LocalizedString,
      shop2: {
        en: 'Sun–Wed 9:00 AM – 8:00 PM · Thu–Sat 9:00 AM – 10:00 PM',
        es: 'Dom–Mié 9:00 AM – 8:00 PM · Jue–Sáb 9:00 AM – 10:00 PM',
      } as LocalizedString,
    },
    note: {
      en: 'Our barbers work in English and Spanish — explain your cut in whichever language is easier.',
      es: 'Nuestros barberos trabajan en español y en inglés — explica tu corte en el idioma que te sea más fácil.',
    } as LocalizedString,
  },
  /* Hub FAQs (content only — no FAQPage schema; the owner's
     Contact-FAQ-schema decision has not been extended to it). */
  faqs: [
    {
      question: { en: 'Do I need an appointment, or can I just walk in?', es: '¿Necesito cita, o puedo llegar sin avisar?' },
      answer: {
        en: 'Walk-ins are welcome at both shops, every day. Calling ahead — (407) 470-4846 for Southchase, (407) 820-4541 for Florida Mall — is the surest way to skip the wait at busy times.',
        es: 'Aceptamos clientes sin cita en ambas barberías, todos los días. Llamar antes — (407) 470-4846 para Southchase, (407) 820-4541 para Florida Mall — es la forma más segura de evitar la espera en las horas ocupadas.',
      },
    },
    {
      question: { en: 'How do I know which fade to ask for?', es: '¿Cómo sé qué degradado pedir?' },
      answer: {
        en: 'Start with where you want the fade to begin: low is softest, high is sharpest, mid is the middle ground. The Low Taper Fade guide shows the gentlest option; or just bring a photo — our barbers will translate it into guard numbers.',
        es: 'Empieza por dónde quieres que empiece el degradado: bajo es lo más suave, alto lo más definido, y medio es el punto intermedio. La guía del degradado taper bajo muestra la opción más suave; o simplemente trae una foto — nuestros barberos la traducen a números de peine.',
      },
    },
    {
      question: { en: 'Do both shops cut every style in this directory?', es: '¿Ambas barberías hacen todos los estilos de este directorio?' },
      answer: {
        en: 'Yes. Every style listed here is cut at both locations, by barbers who work in English and Spanish.',
        es: 'Sí. Todos los estilos de esta lista se cortan en ambas ubicaciones, con barberos que trabajan en español y en inglés.',
      },
    },
    {
      question: { en: 'How long will my cut stay sharp?', es: '¿Cuánto tiempo se mantiene definido mi corte?' },
      answer: {
        en: 'It depends on the style: a skin fade is at its best for about a week, a mid fade for about two, and a low taper fade for three to four. Each style guide gives its own timeline — and a between-cuts line-up makes any of them look new again.',
        es: 'Depende del estilo: un degradado al ras está en su mejor punto por una semana, un degradado medio por unas dos, y un degradado taper bajo por tres o cuatro. Cada guía de estilo da su propio tiempo — y un delineado entre cortes hace que cualquiera se vea nuevo otra vez.',
      },
    },
    {
      question: { en: 'Can I explain my cut in Spanish?', es: '¿Puedo explicar mi corte en español?' },
      answer: {
        en: 'Of course. Our barbers work in Spanish and English — describe your cut in whichever language is easier, at either shop.',
        es: 'Claro que sí. Nuestros barberos trabajan en español y en inglés — describe tu corte en el idioma que te sea más fácil, en cualquiera de las dos barberías.',
      },
    },
    {
      question: { en: 'Do you cut kids’ hair?', es: '¿Cortan el cabello de niños?' },
      answer: {
        en: 'Yes — kids of all ages, including first haircuts and father-and-son visits. Quiet weekday mornings are the calmest time for little ones.',
        es: 'Sí — niños de todas las edades, incluyendo primeros cortes y visitas de padre e hijo. Las mañanas tranquilas entre semana son el momento más calmado para los pequeños.',
      },
    },
  ] as { question: LocalizedString; answer: LocalizedString }[],
};

/* ——— The 42-style inventory ———
   Names + one-liners are the hub card / roadmap copy of record
   (directory-00-hub.md). `photoSource` is the blog-images library
   filename mapped to the style (CREDITS.md §8); a missing photoSource
   is a recorded GAP — the page waits, the card ships photo-less only
   if the plan allows, and gaps are never filled with mis-captioned
   shots. */

const ALL_HAIR: HairType[] = ['straight', 'wavy', 'curly', 'textured'];
const SM: TopLength[] = ['short', 'medium'];
const ML: TopLength[] = ['medium', 'long'];
const NONE: HairType[] = [];
const NOTOP: TopLength[] = [];

const s = (
  _id: string,
  slug: string,
  category: StyleCategoryId,
  status: StyleStatus,
  hairTypes: HairType[],
  topLength: TopLength[],
  upkeep: Upkeep,
  enName: string,
  enLiner: string,
  esName: string,
  esLiner: string,
  extra?: Partial<StyleEntry>,
): StyleEntry => ({
  _id,
  slug,
  category,
  status,
  hairTypes,
  topLength,
  upkeep,
  locales: {
    en: { name: enName, oneLiner: enLiner },
    es: { name: esName, oneLiner: esLiner },
  },
  ...extra,
});

export const styles: StyleEntry[] = [
  /* Fades */
  s('style-1', 'fade-haircut', 'fades', 'roadmap', ALL_HAIR, SM, 'medium',
    'Fade Haircut',
    'The pillar style — the blend itself, at whatever height your head and hair wear best.',
    'Corte degradado (fade)',
    'El estilo central — la mezcla misma, a la altura que mejor le quede a tu cabeza y tu cabello.',
    { photoSource: 'fade-hero-candidate-01.jpg' }),
  /* style-2 (Low Fade) is appended below with its full page content;
     it is the second LIVE entry (Tier 1 build order #2). */
  /* style-3 (Mid Fade) is appended below with its full page content;
     it is the third LIVE entry (Tier 1 build order #5, built
     2027-01-01 after Goatee was skipped on its photo gap). */
  s('style-4', 'high-fade', 'fades', 'inventory', ALL_HAIR, SM, 'high',
    'High Fade',
    'Maximum contrast, taken high above the temples — the boldest fade, and the fastest to grow out.',
    'Degradado alto (high fade)',
    'Contraste máximo, subido por encima de las sienes — el degradado más marcado, y el que crece más rápido.',
    { photoSource: 'fade-clippers-01.jpg' }),
  s('style-5', 'skin-fade', 'fades', 'roadmap', ALL_HAIR, ['short'], 'high',
    'Skin Fade (Bald Fade)',
    'Down to the skin at the bottom — the sharpest look we cut, at its best for about a week.',
    'Degradado al ras (skin fade)',
    'Hasta la piel en la parte baja — el acabado más definido que hacemos, en su mejor punto por una semana.'),
  s('style-6', 'drop-fade', 'fades', 'inventory', ['wavy', 'curly', 'textured'], ['medium'], 'medium',
    'Drop Fade',
    'The fade line arcs down behind the ear, following your head — a natural partner for curls and longer tops.',
    'Degradado caído (drop fade)',
    'La línea del degradado cae en arco detrás de la oreja, siguiendo tu cabeza — el socio natural de los rizos y las partes de arriba largas.'),
  s('style-7', 'burst-fade', 'fades', 'inventory', ['wavy', 'curly', 'textured'], ML, 'medium',
    'Burst Fade',
    'A semicircle burst around the ear with length kept at the back — the modern mullet and faux-hawk partner.',
    'Degradado burst (burst fade)',
    'Un semicírculo alrededor de la oreja con largo conservado atrás — el compañero del mullet moderno y el faux-hawk.'),
  s('style-8', 'temple-fade', 'fades', 'roadmap', ALL_HAIR, ML, 'low',
    'Temple Fade',
    'Only the temples and neckline are faded — the subtle, grown-up entry fade that lasts the longest.',
    'Degradado de sienes (temple fade)',
    'Solo se degradan las sienes y la nuca — el degradado de entrada, sutil y adulto, que más dura.'),

  /* Tapers — style-9 (Low Taper Fade) is appended below with its
     full page content; it is the launch LIVE entry. */
  s('style-10', 'mid-taper-fade', 'tapers', 'inventory', ALL_HAIR, SM, 'low',
    'Mid Taper Fade',
    'The taper taken a little higher than the low — still no full fade, still easy to wear.',
    'Degradado taper medio',
    'El taper un poco más arriba que el bajo — todavía sin degradado completo, todavía fácil de llevar.',
    { photoSource: 'low-taper-fade-02.jpg' }),
  s('style-11', 'high-taper-fade', 'tapers', 'inventory', ['straight', 'wavy'], SM, 'medium',
    'High Taper Fade',
    'The boldest taper — approaching fade territory without ever going to the skin.',
    'Degradado taper alto',
    'El taper más marcado — se acerca al territorio del degradado sin llegar nunca a la piel.'),
  s('style-12', 'taper-fade', 'tapers', 'inventory', ALL_HAIR, SM, 'low',
    'Taper Fade',
    'The umbrella term clients actually say at the counter — what it means, and which taper is yours.',
    'Degradado taper',
    'El término general que los clientes realmente dicen al llegar — qué significa y cuál taper es el tuyo.'),
  s('style-13', 'classic-taper', 'tapers', 'inventory', ['straight', 'wavy'], SM, 'low',
    'Classic Taper',
    'The scissor-led original — clean tapered neckline, no clipper fade; grows out the most gracefully of all.',
    'Corte taper clásico',
    'El original a tijera — nuca taper limpia, sin degradado de máquina; es el que crece con más gracia de todos.'),

  /* Classic & Modern Cuts */
  s('style-14', 'buzz-cut', 'classic-modern', 'inventory', ALL_HAIR, ['short'], 'low',
    'Buzz Cut',
    'One length all over — and with a taper and a line-up, a barber’s buzz beats a bathroom buzz every time.',
    'Corte rapado (buzz cut)',
    'Una sola longitud en toda la cabeza — y con taper y delineado, el rapado de barbero supera al de casa siempre.',
    { photoSource: 'products-tools-flatlay-01.jpg' }),
  s('style-15', 'crew-cut', 'classic-modern', 'inventory', ['straight', 'wavy'], ['short'], 'low',
    'Crew Cut & Ivy League',
    'Short top, tapered sides; the Ivy League keeps a longer, brushable front. Low effort, always neat.',
    'Corte crew e Ivy League',
    'Parte de arriba corta, lados taper; el Ivy League conserva un frente más largo y peinable. Poco esfuerzo, siempre impecable.'),
  s('style-16', 'french-crop', 'classic-modern', 'inventory', ['straight', 'wavy'], ['short'], 'medium',
    'French Crop & Textured Fringe',
    'Short forward fringe with a textured top — the forgiving cut, and a quiet ally for a receding hairline.',
    'Corte francés (French crop) y flequillo texturizado',
    'Flequillo corto hacia adelante con la parte de arriba texturizada — el corte que perdona, y un aliado discreto para las entradas.'),
  s('style-17', 'edgar-cut', 'classic-modern', 'inventory', ['straight'], ['short'], 'high',
    'Edgar Cut',
    'High straight fringe with a fade — the cut our clients ask for by name; the straight line is the whole cut.',
    'Corte Edgar',
    'Flequillo recto y alto con degradado — el corte que nuestros clientes piden por nombre; la línea recta es todo el corte.'),
  s('style-18', 'pompadour', 'classic-modern', 'inventory', ['straight', 'wavy'], ['long'], 'high',
    'Pompadour',
    'Volume swept up and back — needs length on top and two minutes of styling; worth both.',
    'Tupé (pompadour)',
    'Volumen peinado hacia arriba y atrás — necesita largo arriba y dos minutos de peinado; vale la pena.'),
  s('style-19', 'quiff', 'classic-modern', 'inventory', ['straight', 'wavy'], ML, 'medium',
    'Quiff',
    'The pompadour’s looser, textured cousin — shorter commitment, more forgiving grow-out.',
    'Quiff',
    'El primo relajado y texturizado del pompadour — menos compromiso, y crece con más gracia.'),
  s('style-20', 'side-part', 'classic-modern', 'inventory', ['straight', 'wavy'], ['medium'], 'medium',
    'Side Part & Slick Back',
    'The two classic finishes on a tapered base — hard part or natural part, matte or shine.',
    'Raya lateral y peinado hacia atrás',
    'Los dos acabados clásicos sobre una base taper — raya marcada o natural, mate o con brillo.'),
  s('style-21', 'middle-part', 'classic-modern', 'inventory', ['straight', 'wavy'], ['long'], 'medium',
    'Middle Part & Curtains',
    'Needs grow-out length first — the honest timeline, and how to survive Florida humidity while it grows.',
    'Raya al medio',
    'Primero necesita crecer — el tiempo honesto que toma, y cómo sobrevivir la humedad de Florida mientras crece.'),
  s('style-22', 'modern-mullet', 'classic-modern', 'inventory', ['wavy', 'curly', 'textured'], ['long'], 'medium',
    'Modern Mullet',
    'Burst or temple fade in front, length kept at the back — the modern version, cut the local way.',
    'Mullet moderno',
    'Degradado burst o de sienes al frente, largo conservado atrás — la versión moderna, cortada al estilo local.'),
  s('style-23', '360-waves', 'classic-modern', 'inventory', ['textured'], ['short'], 'high',
    '360 Waves',
    'The cut behind the pattern — the right guard depth for waves, cut and maintained in the chair.',
    '360 waves',
    'El corte detrás del patrón — la profundidad de peine correcta para los waves, cortado y mantenido en la silla.'),

  /* Beard Styles */
  s('style-24', 'beard-shaping', 'beard-styles', 'inventory', NONE, NOTOP, 'medium',
    'Beard Shaping & Detailing',
    'Not a tidy-up — cheek line, neckline and bulk sculpted to your face, finished with the razor.',
    'Perfilado y detalle de barba',
    'No es un simple arreglo — línea de mejillas, cuello y volumen esculpidos según tu cara, con acabado a navaja.',
    { photoSource: 'beard-razor-01.jpg' }),
  s('style-25', 'beard-trim', 'beard-styles', 'inventory', NONE, NOTOP, 'medium',
    'Beard Trim',
    'The maintenance service — length, shape check and line cleanup, on a schedule by beard length.',
    'Arreglo de barba',
    'El servicio de mantenimiento — largo, revisión de forma y limpieza de líneas, con un calendario según el largo de tu barba.',
    { photoSource: 'beard-trim-01.jpg' }),
  s('style-26', 'goatee', 'beard-styles', 'roadmap', NONE, NOTOP, 'medium',
    'Goatee',
    'Classic, Van Dyke or anchor — the shape that skips your weak zones and sharpens your jaw.',
    'Perilla (goatee)',
    'Clásica, Van Dyke o ancla — la forma que evita tus zonas débiles y define tu mandíbula.'),
  s('style-27', 'full-beard', 'beard-styles', 'inventory', NONE, NOTOP, 'medium',
    'Full Beard',
    'The long-beard service — shape by face, bulk under control, and the neckline decision made right.',
    'Barba completa',
    'El servicio para la barba larga — forma según tu cara, volumen bajo control y la decisión del cuello bien tomada.',
    { photoSource: 'beard-full-01.jpg' }),
  s('style-28', 'stubble-beard', 'beard-styles', 'inventory', NONE, NOTOP, 'low',
    'Stubble & Short Beard',
    'Deliberate stubble is a maintained style, not skipped shaving — even length, clean edges.',
    'Barba corta y de pocos días',
    'La barba de pocos días con intención es un estilo mantenido, no dejar de afeitarse — largo parejo, bordes limpios.'),
  s('style-29', 'mustache', 'beard-styles', 'inventory', NONE, NOTOP, 'low',
    'Mustache Trim & Styles',
    'Chevron and classic shapes, trimmed and balanced with your beard — a small service that changes the whole face.',
    'Arreglo y estilos de bigote',
    'Formas chevron y clásicas, recortadas y en equilibrio con tu barba — un servicio pequeño que cambia toda la cara.'),
  s('style-30', 'hot-towel-shave', 'beard-styles', 'inventory', NONE, NOTOP, 'low',
    'Hot Towel Shave',
    'The traditional service, step by step — hot towels, lather, straight razor, clean finish.',
    'Afeitado con toalla caliente',
    'El servicio tradicional, paso a paso — toallas calientes, espuma, navaja clásica y un acabado limpio.',
    { photoSource: 'hot-towel-shave-01.jpg' }),

  /* Kids */
  s('style-31', 'kids-haircuts', 'kids', 'inventory', ALL_HAIR, SM, 'low',
    'Kids Haircuts',
    'Cuts for kids of all ages, with a patience-first chair and a plan for what to expect.',
    'Cortes de cabello para niños',
    'Cortes para niños de todas las edades, con una silla paciente y un plan claro de qué esperar.',
    { photoSource: 'kids-first-haircut-01.jpg' }),
  s('style-32', 'kids-fades', 'kids', 'inventory', ALL_HAIR, ['short'], 'medium',
    'Kids Fades',
    'The grown-up menu sized for kids — low and mid fades that pass dress codes and grow out kindly.',
    'Degradados para niños',
    'El menú de adultos en tamaño niño — degradados bajos y medios que pasan el código de vestimenta y crecen con gracia.'),
  s('style-33', 'first-haircut', 'kids', 'inventory', ALL_HAIR, ['short'], 'low',
    'First Haircut',
    'His first cut, done right — when to come in, what the visit looks like, and the keepsake moment.',
    'El primer corte de tu hijo',
    'Su primer corte, bien hecho — cuándo venir, cómo es la visita y el momento para guardar.',
    { photoSource: 'kids-father-son-01.jpg' }),
  s('style-34', 'father-son-cuts', 'kids', 'inventory', ALL_HAIR, SM, 'low',
    'Father & Son Cuts',
    'Side-by-side chairs, one visit — even matching cuts, the same fade in two sizes.',
    'Cortes padre e hijo',
    'Sillas lado a lado, una sola visita — incluso cortes iguales, el mismo degradado en dos tamaños.'),

  /* Fixes & Special Cases */
  s('style-35', 'line-up', 'fixes', 'inventory', ALL_HAIR, ['short'], 'low',
    'Line-Up, Edge-Up & Shape-Up',
    'Three names, one razor finish — the between-cuts refresh that makes any fade look new again.',
    'Delineado (line-up)',
    'Tres nombres, un solo acabado a navaja — el retoque entre cortes que hace que cualquier degradado se vea nuevo otra vez.'),
  s('style-36', 'hair-designs', 'fixes', 'inventory', ALL_HAIR, ['short'], 'high',
    'Hair Designs & Freestyle',
    'Parts, lines and freestyle designs cut to your idea — bring a photo and we’ll build it.',
    'Diseños en el cabello',
    'Rayas, líneas y diseños freestyle cortados según tu idea — trae una foto y lo construimos.'),
  s('style-37', 'receding-hairline-haircuts', 'fixes', 'inventory', ['straight', 'wavy'], ['short'], 'low',
    'Haircuts for a Receding Hairline',
    'The honest barber’s picks by stage — what works with your hairline, never against it. No treatments, no promises.',
    'Cortes para entradas',
    'Las recomendaciones honestas del barbero según la etapa — lo que trabaja con tus entradas, nunca contra ellas. Sin tratamientos ni promesas.',
    { photoSource: 'bad-haircut-consult-01.jpg' }),
  s('style-38', 'thin-hair-haircuts', 'fixes', 'inventory', ['straight', 'wavy'], ['short'], 'low',
    'Haircuts for Thin & Thinning Hair',
    'Shorter reads thicker — the cuts and styling choices that make fine hair look like more.',
    'Cortes para cabello fino',
    'Más corto se ve más abundante — los cortes y el peinado que hacen que el cabello fino se vea con más volumen.'),
  s('style-39', 'curly-hair-cuts', 'fixes', 'inventory', ['curly'], SM, 'medium',
    'Curly Hair Cuts',
    'Curly tapers and fades cut for the curl pattern — no unasked thinning shears, ever.',
    'Cortes para cabello rizado',
    'Tapers y degradados rizados cortados para tu patrón de rizo — sin tijeras de entresacar sin permiso, nunca.'),
  s('style-40', 'face-shape-haircuts', 'fixes', 'inventory', ALL_HAIR, SM, 'low',
    'The Best Haircut for Your Face Shape',
    'Round, square, oval or long — what your face shape needs, with every pick linked to its style page.',
    'El mejor corte según la forma de tu cara',
    'Redonda, cuadrada, ovalada o larga — lo que la forma de tu cara necesita, con cada recomendación enlazada a su página de estilo.',
    { photoSource: 'barber-at-work-01.jpg' }),
  s('style-41', 'bad-haircut-fix', 'fixes', 'inventory', ALL_HAIR, ['short'], 'medium',
    'Bad Haircut Fix',
    'Uneven blend, bad lines, rough outline — what a corrective cut can fix today, and what only time fixes.',
    '¿Un mal corte? Lo arreglamos',
    'Mezcla dispareja, líneas malas, contorno dañado — lo que un corte correctivo arregla hoy, y lo que solo el tiempo arregla.',
    { photoSource: 'bad-haircut-fix-01.jpg' }),
  s('style-42', 'senior-cuts', 'fixes', 'inventory', ALL_HAIR, ['short'], 'low',
    'Senior Cuts',
    'A relaxed chair and an easy pace — easy-care shapes that keep looking right for weeks.',
    'Cortes para adultos mayores',
    'Una silla tranquila y sin prisas — formas fáciles de mantener que se siguen viendo bien por semanas.'),
];

/* ——— Style 9 — Low Taper Fade (LIVE at launch, full page) ———
   Inserted at its inventory position (first Taper) below. Page copy
   is directory-01-low-taper-fade.md verbatim (site typographic
   conventions applied). Alt texts describe the processed photos as
   they actually are: the hero shows scissor-and-comb work, the
   secondary a trimmer on the taper — scene only, never the shops'
   own work. */

export const lowTaperFade: StyleEntry = {
  _id: 'style-9',
  slug: 'low-taper-fade',
  category: 'tapers',
  status: 'live',
  hairTypes: ALL_HAIR,
  topLength: SM,
  upkeep: 'low',
  lastsWeeks: '3–4',
  photo: '/images/style-low-taper-fade-v1.webp',
  photoSource: 'low-taper-fade-01.jpg',
  imageAlt: {
    en: 'Barber cutting a client’s hair with scissors and a comb in a barbershop',
    es: 'Barbero cortando el cabello de un cliente con tijera y peine en una barbería',
  },
  secondaryImage: '/images/style-low-taper-fade-cut-v1.webp',
  secondaryAlt: {
    en: 'Close-up of a barber trimming a taper with a trimmer (black and white)',
    es: 'Primer plano de un barbero recortando un taper con una recortadora (blanco y negro)',
  },
  /* The Services page carries no per-service anchor; the Fade
     Haircut service lives in the Haircuts & Fades group. */
  serviceAnchor: 'haircuts-fades',
  locales: {
    en: {
      name: 'Low Taper Fade',
      oneLiner:
        'Taper only at the sideburns and neckline, hair kept on the sides — the most-requested cut of 2026, sharp for 3–4 weeks.',
    },
    es: {
      name: 'Degradado taper bajo (low taper fade)',
      oneLiner:
        'Taper solo en las patillas y la nuca, con el cabello conservado en los lados — el corte más pedido de 2026, definido por 3–4 semanas.',
    },
  },
  page: {
    en: {
      title: 'Low Taper Fade',
      seoTitle: 'Low Taper Fade in Orlando — New Barbershop',
      metaDescription:
        'The low taper fade, explained by Orlando barbers: what it is, who it suits, how long it lasts and exactly what to ask for. Walk-ins welcome. Call (407) 470-4846.',
      h1: 'Low Taper Fade in Orlando',
      intro:
        'A low taper fade cleans up only the sideburns and the neckline — the edges are faded short while the sides keep their hair, so there is no skin showing and no hard line. It is the most-requested cut in our chairs right now, because it looks sharp on day one and still looks right three or four weeks later.',
      glance: [
        { label: 'Hair types', value: 'straight, wavy, curly, textured — all of them' },
        { label: 'Length on top', value: 'short to medium, your choice (scissors or clippers)' },
        { label: 'Fade height', value: 'taper only — sideburns and neckline, the sides keep their hair' },
        { label: 'Stays sharp', value: '3–4 weeks — the longest-wearing cut in the fade family' },
        { label: 'Upkeep', value: 'low' },
      ],
      headings: {
        whatItIs: 'What it is',
        whoItSuits: 'Who it suits',
        lasts: 'How long it lasts & maintenance',
        script: 'Tell your barber',
        howWeCut: 'How we cut it here',
        variations: 'Variations & related styles',
        faq: 'FAQ',
        book: 'Book this cut',
      },
      whatItIs: [
        'A taper is the smallest version of a fade. Instead of blending a whole panel up the side of the head, the barber fades only two small zones: the sideburns in front of the ear, and the neckline at the back. At the very edge those zones go down to the shortest guard and melt upward into your hair; a few inches above them, the sides keep their full length and weight, blended in with scissors or clippers-over-comb. There is no carved guideline running up the side, and the neckline is faded out naturally — no blocked, squared-off line unless you ask for one.',
        'That is also the difference from a low fade: a low fade takes the blend up around the ear and removes noticeably more hair from the sides. The low taper fade leaves the sides covered — from a few feet away it reads as a clean, classic haircut; only the edges are faded.',
      ],
      whoItSuits: [
        'Almost everyone — which is exactly why it is the cut of the moment. It is the easiest first step into fades, because nothing about it is extreme and it grows out gently. It is one of the best options for wavy and curly hair: the sides keep enough length to lie the way your hair wants to lie, instead of being taken down to where curls fight back. It passes any workplace or school dress code, and it is the taper men choose when they are growing out a sharper fade and want the in-between months to look deliberate.',
        'Not ideal if… you want real contrast or skin showing on the sides — that is a low fade or a skin fade, not a taper. And if you wear the top buzz-short already, a taper adds little; a clean line-up will do more for you.',
      ],
      lasts: [
        'Plan on 3–4 weeks of looking sharp — the longest runway of any cut in the fade family, because the faded zones are small and settle into your natural growth instead of fighting it. What goes first is the neckline: the clean edge at the back softens, and the sideburn points lose their precision, while the rest of the cut still looks fine.',
        'Between full cuts, a quick neck cleanup or line-up (about 10–15 minutes in the chair) restores the edges and stretches the cut another week or two. At home, leave the edges alone — one pass with home clippers at the wrong guard can erase the taper your barber built.',
      ],
      lastsBlogLead: 'Our full schedule for every style is in the blog post ',
      lastsBlogLabel: 'How Often Should a Man Get a Haircut?',
      script: [
        '“Low taper fade.”',
        '“Keep the length on the sides — just clean up the sideburns and the neckline.”',
        '“On top: [keep it natural / scissor cut / a number 4]” — pick your length.',
        '“Tapered neckline, no hard line.”',
        'Bringing a photo is always welcome — it settles the top length in two seconds.',
      ],
      howWeCut: [
        'We start with your hair dry and a quick consult — how you wear the top decides everything else.',
        'The top is cut to your length, scissors or clippers, and textured if your hair needs it.',
        'The sideburns are tapered: shortest at the edge, melting into the side length.',
        'The neckline is tapered and cleaned out, faded so no line is left behind.',
        'The sides are blended into the two taper zones, the front edge is lined up if you want it, and we finish with a mirror check from every angle.',
      ],
      serviceLead: 'The low taper fade is part of our ',
      serviceName: 'Fade Haircut',
      serviceTail: ' service. Explain it in English or Spanish — we work in both, at both shops.',
      variations: [
        { name: 'Mid Taper Fade', note: 'the same idea, taken a little higher' },
        { name: 'High Taper Fade', note: 'the boldest taper, close to fade territory' },
        { name: 'Classic Taper', note: 'the scissor-led original, no clipper fade at all' },
        { name: 'Low Fade', note: 'one step sharper: the blend rises around the ear' },
        { name: 'Temple Fade', note: 'even more subtle: temples and neckline only' },
      ],
      faqs: [
        {
          q: 'Is a low taper fade the same as a low fade?',
          a: 'No. A low fade blends up around the ear and takes more hair off the sides; a low taper fade fades only the sideburns and the neckline and leaves the sides covered. Same family, different amount of fade.',
        },
        {
          q: 'How long does a low taper fade last?',
          a: 'About 3–4 weeks looking sharp — the longest of any fade-family cut. A quick neck cleanup between cuts stretches it further.',
        },
        {
          q: 'Does a low taper fade work with curly hair?',
          a: 'It is one of the best cuts for curly and wavy hair. The sides keep enough length to sit naturally, and only the edges are faded, so the curl pattern is never fought.',
        },
        {
          q: 'I want something even more subtle. What should I ask for?',
          a: 'A temple fade (temples and neckline only) or a classic scissor taper. Either one reads as a clean haircut with almost no visible fade.',
        },
        {
          q: 'What does a low taper fade cost?',
          a: 'We don’t post prices — the honest answer depends on the full service in the chair. Call either shop and we will quote you on the phone: Southchase (407) 470-4846 · Florida Mall (407) 820-4541.',
        },
      ],
      whatsappNote: 'WhatsApp available at this shop',
      directionsLabel: 'Directions',
      closingLead: 'Not sure the low taper is your cut? Browse the full ',
      closingLinkLabel: 'Style Directory',
      closingTail: ' and compare — or bring us a photo and we will tell you honestly what it takes.',
    },
    es: {
      title: 'Degradado taper bajo (low taper fade)',
      seoTitle: 'Degradado taper bajo en Orlando — New Barbershop',
      metaDescription:
        'El degradado taper bajo explicado por barberos de Orlando: qué es, a quién le queda bien, cuánto dura y qué pedir exactamente. Llama al (407) 470-4846.',
      h1: 'Degradado taper bajo (low taper fade) en Orlando',
      intro:
        'El degradado taper bajo limpia solamente las patillas y la nuca: los bordes se degradan bien cortos mientras los lados conservan su cabello, sin que se vea la piel y sin líneas marcadas. Es el corte más pedido en nuestras sillas ahora mismo, porque se ve definido el primer día y todavía se ve bien tres o cuatro semanas después.',
      glance: [
        { label: 'Tipos de cabello', value: 'liso, ondulado, rizado y texturizado — todos' },
        { label: 'Largo arriba', value: 'corto a medio, tú eliges (tijera o máquina)' },
        { label: 'Altura del degradado', value: 'solo taper — patillas y nuca; los lados conservan su cabello' },
        { label: 'Se mantiene definido', value: '3–4 semanas — el corte que más dura de la familia de los degradados' },
        { label: 'Mantenimiento', value: 'bajo' },
      ],
      headings: {
        whatItIs: 'Qué es',
        whoItSuits: 'A quién le queda bien',
        lasts: 'Cuánto dura y cómo mantenerlo',
        script: 'Dile a tu barbero',
        howWeCut: 'Cómo lo cortamos aquí',
        variations: 'Variaciones y estilos relacionados',
        faq: 'Preguntas frecuentes',
        book: 'Reserva este corte',
      },
      whatItIs: [
        'El taper es la versión más pequeña de un degradado. En vez de difuminar todo un panel por el lado de la cabeza, el barbero degrada solo dos zonas pequeñas: las patillas, frente a la oreja, y la línea de la nuca. En el borde mismo, esas zonas bajan al peine guía más corto y se funden hacia arriba con tu cabello; unas pulgadas más arriba, los lados mantienen todo su largo y su peso, integrados con tijera o con máquina sobre peine. No hay ninguna línea guía marcada subiendo por el lado, y la nuca se degrada de forma natural, sin línea dura ni cuadrada, a menos que la pidas.',
        'Ahí está también la diferencia con un degradado bajo (low fade): el low fade sube la mezcla alrededor de la oreja y quita bastante más cabello de los lados. El taper bajo deja los lados cubiertos: de lejos se lee como un corte clásico y limpio; solo los bordes van degradados.',
      ],
      whoItSuits: [
        'Prácticamente a todo el mundo — y por eso es el corte del momento. Es el primer paso más fácil hacia los degradados, porque no tiene nada de extremo y crece con suavidad. Es una de las mejores opciones para el cabello ondulado y rizado: los lados conservan suficiente largo para caer como tu cabello quiere caer, en vez de bajarlos hasta donde el rizo se defiende. Pasa cualquier código de vestimenta del trabajo o la escuela, y es el taper que eligen los hombres que están dejando crecer un degradado más marcado y quieren que los meses intermedios se vean intencionales.',
        'No es ideal si… buscas contraste real o que se vea la piel en los lados — eso es un degradado bajo o un degradado al ras (skin fade), no un taper. Y si ya llevas la parte de arriba rapada, el taper aporta poco; un buen delineado hará más por ti.',
      ],
      lasts: [
        'Cuenta con 3–4 semanas viéndose definido: el mayor tiempo entre cortes de cualquier estilo de la familia de los degradados, porque las zonas degradadas son pequeñas y se funden con tu crecimiento natural en vez de pelear contra él. Lo primero que se pierde es la nuca: el borde limpio de atrás se suaviza y las puntas de las patillas pierden precisión, mientras el resto del corte todavía se ve bien.',
        'Entre cortes completos, un retoque de cuello o un delineado rápido (unos 10–15 minutos en la silla) restaura los bordes y estira el corte una o dos semanas más. En casa, deja los bordes tranquilos: una pasada con la máquina casera y el peine guía equivocado puede borrar el taper que tu barbero construyó.',
      ],
      lastsBlogLead: 'El calendario completo para cada estilo está en nuestra publicación del blog ',
      lastsBlogLabel: '¿Cada cuánto debe cortarse el cabello un hombre?',
      script: [
        '«Un degradado taper bajo (low taper fade).»',
        '«Déjame el largo en los lados — solo limpia las patillas y la nuca.»',
        '«Arriba: [natural / a tijera / un número 4]» — elige tu largo.',
        '«La nuca degradada, sin línea marcada.»',
        'Traer una foto siempre ayuda: define el largo de arriba en dos segundos.',
      ],
      howWeCut: [
        'Empezamos con tu cabello seco y una consulta rápida: cómo llevas la parte de arriba decide todo lo demás.',
        'La parte de arriba se corta a tu largo, con tijera o máquina, y se texturiza si tu cabello lo necesita.',
        'Las patillas se degradan: más corto en el borde, fundiéndose con el largo del lado.',
        'La nuca se degrada y se limpia, difuminada para que no quede ninguna línea.',
        'Los lados se integran con las dos zonas taper, el borde frontal se delinea si lo quieres, y terminamos con revisión en el espejo desde todos los ángulos.',
      ],
      serviceLead: 'El degradado taper bajo forma parte de nuestro servicio de ',
      serviceName: 'Corte degradado (Fade)',
      serviceTail: '. Explícalo en español o en inglés — trabajamos en los dos idiomas, en ambas barberías.',
      variations: [
        { name: 'Degradado taper medio (mid taper fade)', note: 'la misma idea, un poco más arriba' },
        { name: 'Degradado taper alto (high taper fade)', note: 'el taper más marcado, cerca del territorio del degradado' },
        { name: 'Corte taper clásico', note: 'el original a tijera, sin degradado de máquina' },
        { name: 'Degradado bajo (low fade)', note: 'un paso más definido: la mezcla sube alrededor de la oreja' },
        { name: 'Degradado de sienes (temple fade)', note: 'todavía más sutil: solo sienes y nuca' },
      ],
      faqs: [
        {
          q: '¿El degradado taper bajo es lo mismo que un degradado bajo (low fade)?',
          a: 'No. El low fade difumina subiendo alrededor de la oreja y quita más cabello de los lados; el taper bajo degrada solo las patillas y la nuca y deja los lados cubiertos. Misma familia, distinta cantidad de degradado.',
        },
        {
          q: '¿Cuánto dura un degradado taper bajo?',
          a: 'Unas 3–4 semanas viéndose definido — lo que más dura de cualquier corte de la familia de los degradados. Un retoque de cuello entre cortes lo estira todavía más.',
        },
        {
          q: '¿El degradado taper bajo funciona con el cabello rizado?',
          a: 'Es uno de los mejores cortes para el cabello rizado y ondulado. Los lados conservan suficiente largo para asentarse de forma natural, y solo los bordes van degradados, así que nunca se pelea contra el patrón de tu rizo.',
        },
        {
          q: 'Quiero algo todavía más sutil. ¿Qué pido?',
          a: 'Un degradado de sienes (temple fade — solo sienes y nuca) o un taper clásico a tijera. Cualquiera de los dos se lee como un corte limpio, casi sin degradado visible.',
        },
        {
          q: '¿Cuánto cuesta un degradado taper bajo?',
          a: 'No publicamos precios — la respuesta honesta depende del servicio completo en la silla. Llama a cualquiera de las dos barberías y te damos el precio por teléfono: Southchase (407) 470-4846 · Florida Mall (407) 820-4541.',
        },
      ],
      whatsappNote: 'WhatsApp disponible en esta barbería',
      directionsLabel: 'Cómo llegar',
      closingLead: '¿No estás seguro de que el taper bajo sea tu corte? Explora el ',
      closingLinkLabel: 'Directorio de estilos completo',
      closingTail: ' y compara — o tráenos una foto y te decimos honestamente lo que necesitas.',
    },
  },
};

/* Inventory position: style-9 is the first Taper. It splices at 7
   because style-2 (Low Fade) is held out of the base array and
   spliced back in at index 1 below, shifting this entry to 8. */
styles.splice(7, 0, lowTaperFade);

/* ——— Style 2 — Low Fade (LIVE, Tier 1 build order #2, 2026-12-30) ———
   Page copy is directory-02-low-fade.md. Hero-photo deviation of
   record: the plan mapped fade-hero-candidate-02.jpg to this page,
   but that photo is Blog Post #2's hero (staged 2026-12-29), so the
   hero here is fade-hero-candidate-01.jpg (Pexels 7447148, Gustavo
   Fring) — not used as a live hero anywhere else. Knock-on: the
   future Fade Haircut pillar page needs a fresh verified photo.
   Alt texts describe the scene only, never the shops' own work. */

export const lowFade: StyleEntry = {
  _id: 'style-2',
  slug: 'low-fade',
  category: 'fades',
  status: 'live',
  hairTypes: ALL_HAIR,
  topLength: SM,
  upkeep: 'medium',
  lastsWeeks: '2–3',
  photo: '/images/style-low-fade-v1.webp',
  photoSource: 'fade-hero-candidate-01.jpg',
  imageAlt: {
    en: 'Barber using clippers to cut a client’s fade in a barbershop',
    es: 'Barbero usando la máquina para cortar el degradado de un cliente en una barbería',
  },
  secondaryImage: '/images/style-low-fade-cut-v1.webp',
  secondaryAlt: {
    en: 'Close-up of a barber creating a haircut with clippers at a client’s neckline in a barbershop',
    es: 'Primer plano de un barbero creando un corte con la máquina en la nuca de un cliente en una barbería',
  },
  serviceAnchor: 'haircuts-fades',
  locales: {
    en: {
      name: 'Low Fade',
      oneLiner:
        'The fade starts low, around the ears — clean and sharp, with more hair kept on the sides.',
    },
    es: {
      name: 'Degradado bajo (low fade)',
      oneLiner:
        'El degradado empieza bajo, alrededor de las orejas — limpio y definido, conservando más cabello en los lados.',
    },
  },
  page: {
    en: {
      title: 'Low Fade',
      seoTitle: 'Low Fade in Orlando — New Barbershop',
      metaDescription:
        'The low fade, explained by Orlando barbers: what it is, who it suits, how long it lasts and exactly what to ask for. Walk-ins welcome. Call (407) 470-4846.',
      h1: 'Low Fade in Orlando',
      intro:
        'A low fade starts the blend low — around the ears and the neckline — and keeps more hair on the sides than any other true fade. It is the clean, sharp look that still reads professional: the sides are faded, not just cleaned up, but the fade never climbs high enough to change the shape of your head. If you want a real fade without the bold contrast of a mid or high fade, this is the one most men start with — and plenty never switch.',
      glance: [
        { label: 'Hair types', value: 'straight, wavy, curly, textured — all of them' },
        { label: 'Length on top', value: 'short to medium, your choice (scissors or clippers)' },
        { label: 'Fade height', value: 'low — the blend starts around the ears and the neckline' },
        { label: 'Stays sharp', value: 'about 2 weeks at its sharpest; most clients rebook every 2–3 weeks' },
        { label: 'Upkeep', value: 'medium' },
      ],
      headings: {
        whatItIs: 'What it is',
        whoItSuits: 'Who it suits',
        lasts: 'How long it lasts & maintenance',
        script: 'Tell your barber',
        howWeCut: 'How we cut it here',
        variations: 'Variations & related styles',
        faq: 'FAQ',
        book: 'Book this cut',
      },
      whatItIs: [
        'A fade blends the sides from longer at the top of the side down to shortest at the bottom, with no hard line where the length changes. In a low fade, that whole blend sits low on the head: the shortest part starts just above the ear and around the neckline, and the blend is finished before it reaches the temples. Above the blend, the sides keep noticeably more hair and weight than they do in a mid or high fade — which is why a low fade looks softer and more natural while still being unmistakably a fade.',
        'The bottom of the blend is your choice: it can stop at a very short guard for a softer finish, or go down to the skin around the ear and neckline for the sharpest version (a low skin fade). Either way, “low” describes where the fade starts, not how short it goes — tell your barber both things.',
        'That is also the difference from a low taper fade: a taper fades only two small zones — the sideburns and the neckline — and leaves the rest of the sides covered. A low fade fades the whole side and back, just starting low. And against a mid fade, the low fade’s blend finishes lower, keeps more side hair, and grows out more gently.',
      ],
      whoItSuits: [
        'Almost everyone, and it is the fade we recommend to first-timers: the contrast is real but restrained, so it passes in conservative workplaces and schools, and if you decide you want more contrast next time, your barber just takes the blend higher. It suits round faces especially well — keeping weight low on the sides avoids adding width up high — and it is a kind choice for wavy and curly hair, because the sides keep enough length for the hair to lie naturally instead of being taken down to where it fights back.',
        'Not ideal if… you want maximum contrast or a lot of skin showing high on the sides — that is a mid or high fade. And if you want the absolute longest time between cuts, a low taper fade (3–4 weeks) outlasts this one.',
      ],
      lasts: [
        'A low fade looks its sharpest for about 2 weeks. After that the shortest part around the ears and neckline grows in and the blend softens — the cut still looks tidy, just less crisp — and most clients are back in the chair at 2–3 weeks. What goes first is the edge around the ear and the neckline; the top and the upper sides hold their shape the longest.',
        'Between full cuts, a quick line-up or neck cleanup (about 10–15 minutes in the chair) restores the edges and makes the fade read new again. At home, leave the blend alone — home clippers at the wrong guard will cut a line into it that only a shorter fade can fix. Rinse sweat out after workouts in the Florida heat; salt and product build-up dull the blend faster than growth does.',
      ],
      lastsBlogLead: 'Our full schedule for every style is in the blog post ',
      lastsBlogLabel: 'How Often Should a Man Get a Haircut?',
      script: [
        '“Low fade — keep the blend low, around the ears.”',
        '“At the bottom: [down to the skin / leave a short guard]” — pick your finish.',
        '“On top: [keep it natural / scissor cut / a number 4]” — pick your length.',
        '“Clean neckline, tapered out — no hard line.”',
        'Bringing a photo is always welcome — it settles how low “low” is in two seconds.',
      ],
      howWeCut: [
        'We start with your hair dry and a quick consult — how low, and whether the bottom goes to the skin.',
        'The top is cut to your length, scissors or clippers, and textured if your hair needs it.',
        'The fade is built low: shortest around the ear and neckline, blended up and finished below the temples.',
        'The blend is refined guard by guard until no line shows from any angle.',
        'The neckline is tapered clean, the front edge is lined up if you want it, and we finish with a mirror check from every angle.',
      ],
      serviceLead: 'The low fade is part of our ',
      serviceName: 'Fade Haircut',
      serviceTail: ' service. Explain it in English or Spanish — we work in both, at both shops.',
      variations: [
        { name: 'Low Taper Fade', note: 'even softer: only the sideburns and neckline are faded, the sides keep their hair' },
        { name: 'Mid Fade', note: 'the blend rises to the temples; more contrast' },
        { name: 'High Fade', note: 'the boldest fade, taken high above the temples' },
        { name: 'Skin Fade', note: 'the blend taken all the way down to the skin' },
        { name: 'Temple Fade', note: 'only the temples and neckline, the most subtle fade of all' },
      ],
      faqs: [
        {
          q: 'Is a low fade the same as a low taper fade?',
          a: 'No. A low fade fades the whole side and back, starting low around the ears. A low taper fade fades only the sideburns and the neckline and leaves the sides covered. If you want a visible fade, ask for the low fade; if you want just the edges cleaned, ask for the taper.',
        },
        {
          q: 'How long does a low fade last?',
          a: 'About 2 weeks at its sharpest, and most clients rebook every 2–3 weeks. A line-up or neck cleanup between cuts stretches it further.',
        },
        {
          q: 'Can a low fade go down to the skin?',
          a: 'Yes — that is a low skin fade: the same low starting point, with the bottom of the blend taken to the skin around the ear and neckline. Or keep a short guard at the bottom for a softer finish. Tell your barber which one you want.',
        },
        {
          q: 'Does a low fade work with curly hair?',
          a: 'Yes — it is one of the better fades for curls, because the sides keep enough length for the curl pattern to sit naturally. Only the lowest part of the side is taken short.',
        },
        {
          q: 'What does a low fade cost?',
          a: 'We don’t post prices — the honest answer depends on the full service in the chair. Call either shop and we will quote you on the phone: Southchase (407) 470-4846 · Florida Mall (407) 820-4541.',
        },
      ],
      whatsappNote: 'WhatsApp available at this shop',
      directionsLabel: 'Directions',
      closingLead: 'Want it even softer? See the Low Taper Fade in the full ',
      closingLinkLabel: 'Style Directory',
      closingTail: ' — or bring us a photo and we will tell you honestly which one it is.',
    },
    es: {
      title: 'Degradado bajo (low fade)',
      seoTitle: 'Degradado bajo en Orlando — New Barbershop',
      metaDescription:
        'El degradado bajo explicado por barberos de Orlando: qué es, a quién le queda bien, cuánto dura y qué pedir exactamente. Llama al (407) 470-4846.',
      h1: 'Degradado bajo (low fade) en Orlando',
      intro:
        'El degradado bajo empieza la mezcla abajo — alrededor de las orejas y la nuca — y conserva más cabello en los lados que cualquier otro degradado verdadero. Es el look limpio y definido que todavía se ve profesional: los lados van degradados, no solo limpios, pero el degradado nunca sube lo suficiente para cambiar la forma de tu cabeza. Si quieres un degradado de verdad sin el contraste fuerte de uno medio o alto, este es con el que empiezan la mayoría — y muchos nunca cambian.',
      glance: [
        { label: 'Tipos de cabello', value: 'liso, ondulado, rizado y texturizado — todos' },
        { label: 'Largo arriba', value: 'corto a medio, tú eliges (tijera o máquina)' },
        { label: 'Altura del degradado', value: 'baja — la mezcla empieza alrededor de las orejas y la nuca' },
        { label: 'Se mantiene definido', value: 'unas 2 semanas en su punto más definido; la mayoría vuelve cada 2–3 semanas' },
        { label: 'Mantenimiento', value: 'medio' },
      ],
      headings: {
        whatItIs: 'Qué es',
        whoItSuits: 'A quién le queda bien',
        lasts: 'Cuánto dura y cómo mantenerlo',
        script: 'Dile a tu barbero',
        howWeCut: 'Cómo lo cortamos aquí',
        variations: 'Variaciones y estilos relacionados',
        faq: 'Preguntas frecuentes',
        book: 'Reserva este corte',
      },
      whatItIs: [
        'Un degradado mezcla los lados desde más largo arriba hasta lo más corto abajo, sin ninguna línea marcada donde cambia el largo. En el degradado bajo, toda esa mezcla queda baja en la cabeza: la parte más corta empieza justo encima de la oreja y alrededor de la nuca, y la mezcla termina antes de llegar a las sienes. Encima de la mezcla, los lados conservan bastante más cabello y peso que en un degradado medio o alto — por eso el bajo se ve más suave y natural, sin dejar de ser claramente un degradado.',
        'La parte baja de la mezcla la eliges tú: puede terminar en un peine guía bien corto para un acabado más suave, o bajar hasta la piel alrededor de la oreja y la nuca para la versión más definida (un low fade al ras). En cualquier caso, “bajo” describe dónde empieza el degradado, no qué tan corto queda — dile a tu barbero las dos cosas.',
        'Ahí está también la diferencia con el degradado taper bajo: el taper degrada solo dos zonas pequeñas — las patillas y la nuca — y deja el resto de los lados cubiertos. El degradado bajo degrada todo el lado y la parte de atrás, solo que empezando bajo. Y frente al degradado medio, la mezcla del bajo termina más abajo, conserva más cabello en los lados y crece con más suavidad.',
      ],
      whoItSuits: [
        'Prácticamente a todo el mundo, y es el degradado que recomendamos a quien lo prueba por primera vez: el contraste es real pero discreto, así que pasa en trabajos y escuelas conservadoras, y si la próxima vez quieres más contraste, tu barbero solo sube la mezcla un poco más. Le queda especialmente bien a las caras redondas — mantener el peso bajo en los lados evita agregar ancho arriba — y es una opción amable para el cabello ondulado y rizado, porque los lados conservan suficiente largo para que el cabello caiga natural, en vez de bajarlo hasta donde el rizo se defiende.',
        'No es ideal si… buscas el contraste máximo o mucha piel visible alto en los lados — eso es un degradado medio o alto. Y si quieres el mayor tiempo posible entre cortes, el degradado taper bajo (3–4 semanas) dura más que este.',
      ],
      lasts: [
        'El degradado bajo se ve en su punto más definido por unas 2 semanas. Después, la parte más corta alrededor de las orejas y la nuca crece y la mezcla se suaviza — el corte todavía se ve ordenado, solo menos definido — y la mayoría de los clientes vuelve a la silla a las 2–3 semanas. Lo primero que se pierde es el borde alrededor de la oreja y la nuca; la parte de arriba y los lados altos conservan su forma por más tiempo.',
        'Entre cortes completos, un delineado o retoque de nuca rápido (unos 10–15 minutos en la silla) restaura los bordes y hace que el degradado se vea nuevo otra vez. En casa, deja la mezcla tranquila: la máquina casera con el peine guía equivocado corta una línea que solo se arregla bajando más el degradado. Enjuaga el sudor después de entrenar bajo el calor de Florida; la sal y la acumulación de producto opacan la mezcla más rápido que el crecimiento.',
      ],
      lastsBlogLead: 'El calendario completo para cada estilo está en nuestra publicación del blog ',
      lastsBlogLabel: '¿Cada cuánto debe cortarse el cabello un hombre?',
      script: [
        '«Degradado bajo (low fade) — la mezcla baja, alrededor de las orejas.»',
        '«Abajo: [hasta la piel / déjalo con un peine corto]» — elige tu acabado.',
        '«Arriba: [natural / a tijera / un número 4]» — elige tu largo.',
        '«La nuca limpia y degradada, sin línea marcada.»',
        'Traer una foto siempre ayuda: define qué tan bajo es “bajo” en dos segundos.',
      ],
      howWeCut: [
        'Empezamos con tu cabello seco y una consulta rápida: qué tan bajo, y si la parte baja va hasta la piel.',
        'La parte de arriba se corta a tu largo, con tijera o máquina, y se texturiza si tu cabello lo necesita.',
        'El degradado se construye bajo: más corto alrededor de la oreja y la nuca, mezclado hacia arriba y terminado debajo de las sienes.',
        'La mezcla se refina peine por peine hasta que no se vea ninguna línea desde ningún ángulo.',
        'La nuca se degrada y se limpia, el borde frontal se delinea si lo quieres, y terminamos con revisión en el espejo desde todos los ángulos.',
      ],
      serviceLead: 'El degradado bajo forma parte de nuestro servicio de ',
      serviceName: 'Corte degradado (Fade)',
      serviceTail: '. Explícalo en español o en inglés — trabajamos en los dos idiomas, en ambas barberías.',
      variations: [
        { name: 'Degradado taper bajo (low taper fade)', note: 'todavía más suave: solo se degradan las patillas y la nuca, los lados conservan su cabello' },
        { name: 'Degradado medio (mid fade)', note: 'la mezcla sube hasta las sienes; más contraste' },
        { name: 'Degradado alto (high fade)', note: 'el degradado más marcado, subido por encima de las sienes' },
        { name: 'Degradado al ras (skin fade)', note: 'la mezcla llevada hasta la piel' },
        { name: 'Degradado de sienes (temple fade)', note: 'solo las sienes y la nuca, el degradado más sutil de todos' },
      ],
      faqs: [
        {
          q: '¿El degradado bajo es lo mismo que el degradado taper bajo?',
          a: 'No. El degradado bajo degrada todo el lado y la parte de atrás, empezando bajo alrededor de las orejas. El taper bajo degrada solo las patillas y la nuca y deja los lados cubiertos. Si quieres un degradado visible, pide el bajo; si quieres solo los bordes limpios, pide el taper.',
        },
        {
          q: '¿Cuánto dura un degradado bajo?',
          a: 'Unas 2 semanas en su punto más definido, y la mayoría de los clientes vuelve cada 2–3 semanas. Un delineado o retoque de nuca entre cortes lo estira todavía más.',
        },
        {
          q: '¿El degradado bajo puede bajar hasta la piel?',
          a: 'Sí — ese es el degradado bajo al ras: el mismo punto de inicio bajo, con la parte baja de la mezcla hasta la piel alrededor de la oreja y la nuca. O déjalo con un peine corto abajo para un acabado más suave. Dile a tu barbero cuál quieres.',
        },
        {
          q: '¿El degradado bajo funciona con el cabello rizado?',
          a: 'Sí — es uno de los mejores degradados para los rizos, porque los lados conservan suficiente largo para que el patrón de rizo se asiente natural. Solo la parte más baja del lado se corta bien corta.',
        },
        {
          q: '¿Cuánto cuesta un degradado bajo?',
          a: 'No publicamos precios — la respuesta honesta depende del servicio completo en la silla. Llama a cualquiera de las dos barberías y te damos el precio por teléfono: Southchase (407) 470-4846 · Florida Mall (407) 820-4541.',
        },
      ],
      whatsappNote: 'WhatsApp disponible en esta barbería',
      directionsLabel: 'Cómo llegar',
      closingLead: '¿Lo quieres todavía más suave? Mira el degradado taper bajo en el ',
      closingLinkLabel: 'Directorio de estilos completo',
      closingTail: ' — o tráenos una foto y te decimos honestamente cuál es.',
    },
  },
};

/* Inventory position: style-2 is the second Fade (after fade-haircut). */
styles.splice(1, 0, lowFade);

/* ——— Style 3 — Mid Fade (LIVE, Tier 1 build order #5, 2027-01-01) ———
   Page copy is directory-03-mid-fade.md. Built out of strict build
   order because Tier 1 #3 Goatee's hero photo gap (goatee close-up)
   could not be honestly filled with a verified free-license photo,
   and Tier 1 #4 Fade Haircut still needs a fresh hero (its mapped
   candidate is the Low Fade hero). Hero is fade-side-profile-01.jpg
   (Pexels 4351726, Maksim Goncharenok) — clipper-over-comb work at
   the side of the head; alt describes the scene only. No secondary
   image: the library's other fade close-up is the Low Fade page's
   secondary and is mapped to High Fade. */

export const midFade: StyleEntry = {
  _id: 'style-3',
  slug: 'mid-fade',
  category: 'fades',
  status: 'live',
  hairTypes: ALL_HAIR,
  topLength: SM,
  upkeep: 'medium',
  lastsWeeks: '2–3',
  photo: '/images/style-mid-fade-v1.webp',
  photoSource: 'fade-side-profile-01.jpg',
  imageAlt: {
    en: 'Barber working clippers over a comb at the side of a client’s head in a barbershop',
    es: 'Barbero trabajando la máquina sobre un peine en el lado de la cabeza de un cliente en una barbería',
  },
  serviceAnchor: 'haircuts-fades',
  locales: {
    en: {
      name: 'Mid Fade',
      oneLiner:
        'The middle ground — fade line at the temples; balanced for almost every face and workplace.',
    },
    es: {
      name: 'Degradado medio (mid fade)',
      oneLiner:
        'El punto medio — la línea del degradado a la altura de las sienes; equilibrado para casi toda cara y todo trabajo.',
    },
  },
  page: {
    en: {
      title: 'Mid Fade',
      seoTitle: 'Mid Fade in Orlando — New Barbershop',
      metaDescription:
        'The mid fade, explained by Orlando barbers: what it is, who it suits, how long it lasts and exactly what to ask for. Walk-ins welcome. Call (407) 470-4846.',
      h1: 'Mid Fade in Orlando',
      intro:
        'A mid fade puts the blend line at the temples — right between the soft low fade and the bold high fade. It is the middle ground most men land on: clean, sharp sides with real contrast, but enough hair kept above the blend that the cut still reads balanced from every angle. If a low fade feels too quiet and a high fade feels like too much, this is the one in the middle — and it suits more faces and more workplaces than either extreme.',
      glance: [
        { label: 'Hair types', value: 'straight, wavy, curly, textured — all of them' },
        { label: 'Length on top', value: 'short to medium, your choice (scissors or clippers)' },
        { label: 'Fade height', value: 'mid — the blend line sits at the temples' },
        { label: 'Stays sharp', value: 'about 2 weeks at its sharpest; most clients rebook every 2–3 weeks' },
        { label: 'Upkeep', value: 'medium' },
      ],
      headings: {
        whatItIs: 'What it is',
        whoItSuits: 'Who it suits',
        lasts: 'How long it lasts & maintenance',
        script: 'Tell your barber',
        howWeCut: 'How we cut it here',
        variations: 'Variations & related styles',
        faq: 'FAQ',
        book: 'Book this cut',
      },
      whatItIs: [
        'A fade blends the sides from longer at the top of the side down to shortest at the bottom, with no hard line where the length changes. In a mid fade, that blend is centered at the temples: the shortest part starts around the temple line and just above the ear, and the transition runs through the middle band of the side before it meets the length on top. Barbers place that line slightly differently from head to head — at the temples, or a touch above the ears — which is why a photo of the height you want settles the question faster than any description.',
        'The bottom of the blend is your choice, the same as on any fade: it can stop at a very short guard for a softer finish, or go down to the skin for the sharpest version (a mid skin fade). “Mid” describes where the fade sits, not how short it goes — tell your barber both things.',
        'That is also the difference from a low fade: the low fade’s blend finishes below the temples and keeps noticeably more hair on the sides, so it reads softer and grows out more gently. And against a high fade, the mid keeps the blend from climbing above the temples, so the contrast is strong without the cut looking severe — and the grow-out is kinder.',
      ],
      whoItSuits: [
        'Most face shapes and most workplaces — that is exactly why it is the middle option. The blend at the temples adds definition without adding width up high, so it balances round faces, works with square and oval faces, and pairs with almost any top: scissor-cut and natural, a number on the clippers, or textured and styled forward. It is also the natural step up for low-fade clients who want more contrast, and the natural step down for high-fade clients who want an easier grow-out.',
        'Not ideal if… you want the softest, most conservative fade possible — that is the low fade — or the longest time between cuts, which is the low taper fade (3–4 weeks). On very curly hair the blend needs a barber who works with the growth pattern, because curls spring back at different lengths around the temple; we cut it dry enough to see how your curls actually sit before the blend is set.',
      ],
      lasts: [
        'A mid fade looks its sharpest for about 2 weeks. After that, the shortest part around the temples and ears grows in and the blend softens — the cut still looks tidy, just less crisp — and most clients are back in the chair at 2–3 weeks. What goes first is the clean edge at the temple and around the ear; the top holds its shape the longest.',
        'Between full cuts, a quick line-up or neck cleanup (about 10–15 minutes in the chair) restores the edges and makes the fade read new again. At home, leave the blend alone — home clippers at the wrong guard will cut a line into it that only a shorter fade can fix. Rinse sweat out after workouts in the Florida heat; salt and product build-up dull the blend faster than growth does.',
      ],
      lastsBlogLead: 'Our full schedule for every style is in the blog post ',
      lastsBlogLabel: 'How Often Should a Man Get a Haircut?',
      script: [
        '“Mid fade — the blend line at the temples.”',
        '“At the bottom: [down to the skin / leave a short guard]” — pick your finish.',
        '“On top: [keep it natural / scissor cut / a number 4]” — pick your length.',
        '“Clean neckline, tapered out — no hard line.”',
        'Bringing a photo is always welcome — it settles exactly where “mid” sits on your head.',
      ],
      howWeCut: [
        'We start with your hair dry and a quick consult — where the mid line sits on your head, and whether the bottom goes to the skin.',
        'The top is cut to your length, scissors or clippers, and textured if your hair needs it.',
        'The fade is built at the temples: shortest at the temple line and above the ear, blended down and up until no line shows.',
        'The blend is refined guard by guard, checked against your growth pattern so it grows out evenly.',
        'The neckline is tapered clean, the front edge is lined up if you want it, and we finish with a mirror check from every angle.',
      ],
      serviceLead: 'The mid fade is part of our ',
      serviceName: 'Fade Haircut',
      serviceTail: ' service. Explain it in English or Spanish — we work in both, at both shops.',
      variations: [
        { name: 'Low Fade', note: 'the blend finishes lower, around the ears; softer, more side hair kept' },
        { name: 'High Fade', note: 'the boldest fade, taken high above the temples' },
        { name: 'Low Taper Fade', note: 'only the sideburns and neckline are faded; the longest-wearing option' },
        { name: 'Skin Fade', note: 'the blend taken all the way down to the skin' },
        { name: 'Temple Fade', note: 'only the temples and neckline, the most subtle fade of all' },
      ],
      faqs: [
        {
          q: 'Is a mid fade the same as a medium fade?',
          a: 'Yes — “mid fade” and “medium fade” are two names for the same cut: the blend line at the temples, between low and high.',
        },
        {
          q: 'How long does a mid fade last?',
          a: 'About 2 weeks at its sharpest, and most clients rebook every 2–3 weeks. A line-up or neck cleanup between cuts stretches it further.',
        },
        {
          q: 'Can a mid fade go down to the skin?',
          a: 'Yes — that is a mid skin fade: the same temple-height starting point, with the bottom of the blend taken to the skin. Or keep a short guard at the bottom for a softer finish. Tell your barber which one you want.',
        },
        {
          q: 'Mid fade or low fade — which should I pick?',
          a: 'Pick the mid fade for visible contrast and definition at the temples; pick the low fade for a softer look that keeps more hair on the sides and grows out more gently. Plenty of clients start low and move up to mid once they see how a fade wears on them.',
        },
        {
          q: 'What does a mid fade cost?',
          a: 'We don’t post prices — the honest answer depends on the full service in the chair. Call either shop and we will quote you on the phone: Southchase (407) 470-4846 · Florida Mall (407) 820-4541.',
        },
      ],
      whatsappNote: 'WhatsApp available at this shop',
      directionsLabel: 'Directions',
      closingLead: 'Want it softer? See the Low Fade in the full ',
      closingLinkLabel: 'Style Directory',
      closingTail: ' — or bring us a photo and we will tell you honestly which height it is.',
    },
    es: {
      title: 'Degradado medio (mid fade)',
      seoTitle: 'Degradado medio en Orlando — New Barbershop',
      metaDescription:
        'El degradado medio explicado por barberos de Orlando: qué es, a quién le queda bien, cuánto dura y qué pedir exactamente. Llama al (407) 470-4846.',
      h1: 'Degradado medio (mid fade) en Orlando',
      intro:
        'El degradado medio pone la línea de la mezcla a la altura de las sienes — justo entre el degradado bajo, que es suave, y el alto, que es el más marcado. Es el punto medio que eligen la mayoría: lados limpios y definidos con contraste de verdad, pero con suficiente cabello sobre la mezcla para que el corte se vea equilibrado desde todos los ángulos. Si el degradado bajo te parece muy discreto y el alto demasiado, este es el de en medio — y le queda bien a más caras y más trabajos que cualquiera de los dos extremos.',
      glance: [
        { label: 'Tipos de cabello', value: 'liso, ondulado, rizado y texturizado — todos' },
        { label: 'Largo arriba', value: 'corto a medio, tú eliges (tijera o máquina)' },
        { label: 'Altura del degradado', value: 'media — la línea de la mezcla queda a la altura de las sienes' },
        { label: 'Se mantiene definido', value: 'unas 2 semanas en su punto más definido; la mayoría vuelve cada 2–3 semanas' },
        { label: 'Mantenimiento', value: 'medio' },
      ],
      headings: {
        whatItIs: 'Qué es',
        whoItSuits: 'A quién le queda bien',
        lasts: 'Cuánto dura y cómo mantenerlo',
        script: 'Dile a tu barbero',
        howWeCut: 'Cómo lo cortamos aquí',
        variations: 'Variaciones y estilos relacionados',
        faq: 'Preguntas frecuentes',
        book: 'Reserva este corte',
      },
      whatItIs: [
        'Un degradado mezcla los lados desde más largo arriba hasta lo más corto abajo, sin ninguna línea marcada donde cambia el largo. En el degradado medio, esa mezcla se centra a la altura de las sienes: la parte más corta empieza alrededor de la línea de las sienes y justo encima de la oreja, y la transición recorre la banda media del lado antes de encontrarse con el largo de arriba. Cada barbero coloca esa línea un poco distinto según la cabeza — a la altura de las sienes, o un toque encima de las orejas — por eso una foto de la altura que quieres resuelve la pregunta más rápido que cualquier descripción.',
        'La parte baja de la mezcla la eliges tú, igual que en cualquier degradado: puede terminar en un peine guía bien corto para un acabado más suave, o bajar hasta la piel para la versión más definida (un mid fade al ras). «Medio» describe dónde queda el degradado, no qué tan corto va — dile a tu barbero las dos cosas.',
        'Ahí está también la diferencia con el degradado bajo: la mezcla del bajo termina debajo de las sienes y conserva bastante más cabello en los lados, así que se ve más suave y crece con más suavidad. Y frente al degradado alto, el medio evita que la mezcla suba por encima de las sienes, así que el contraste es fuerte sin que el corte se vea severo — y el crecimiento es más amable.',
      ],
      whoItSuits: [
        'A la mayoría de las formas de cara y la mayoría de los trabajos — exactamente por eso es la opción del medio. La mezcla a la altura de las sienes agrega definición sin agregar ancho arriba, así que equilibra las caras redondas, funciona con caras cuadradas y ovaladas, y combina con casi cualquier parte de arriba: natural a tijera, un número de máquina, o texturizada y peinada hacia adelante. También es el paso natural para quien usa el degradado bajo y quiere más contraste, y el paso natural hacia abajo para quien usa el alto y quiere un crecimiento más fácil.',
        'No es ideal si… buscas el degradado más suave y conservador posible — ese es el degradado bajo — o el mayor tiempo entre cortes, que es el degradado taper bajo (3–4 semanas). En el cabello muy rizado, la mezcla necesita un barbero que trabaje con tu patrón de crecimiento, porque los rizos rebotan a largos distintos alrededor de la sien; lo cortamos lo suficientemente seco para ver cómo caen tus rizos antes de fijar la mezcla.',
      ],
      lasts: [
        'El degradado medio se ve en su punto más definido por unas 2 semanas. Después, la parte más corta alrededor de las sienes y las orejas crece y la mezcla se suaviza — el corte todavía se ve ordenado, solo menos definido — y la mayoría de los clientes vuelve a la silla a las 2–3 semanas. Lo primero que se pierde es el borde limpio en la sien y alrededor de la oreja; la parte de arriba conserva su forma por más tiempo.',
        'Entre cortes completos, un delineado o retoque de nuca rápido (unos 10–15 minutos en la silla) restaura los bordes y hace que el degradado se vea nuevo otra vez. En casa, deja la mezcla tranquila: la máquina casera con el peine guía equivocado corta una línea que solo se arregla bajando más el degradado. Enjuaga el sudor después de entrenar bajo el calor de Florida; la sal y la acumulación de producto opacan la mezcla más rápido que el crecimiento.',
      ],
      lastsBlogLead: 'El calendario completo para cada estilo está en nuestra publicación del blog ',
      lastsBlogLabel: '¿Cada cuánto debe cortarse el cabello un hombre?',
      script: [
        '«Degradado medio (mid fade) — la línea de la mezcla a la altura de las sienes.»',
        '«Abajo: [hasta la piel / déjalo con un peine corto]» — elige tu acabado.',
        '«Arriba: [natural / a tijera / un número 4]» — elige tu largo.',
        '«La nuca limpia y degradada, sin línea marcada.»',
        'Traer una foto siempre ayuda: define exactamente dónde queda el «medio» en tu cabeza.',
      ],
      howWeCut: [
        'Empezamos con tu cabello seco y una consulta rápida: dónde queda la línea media en tu cabeza, y si la parte baja va hasta la piel.',
        'La parte de arriba se corta a tu largo, con tijera o máquina, y se texturiza si tu cabello lo necesita.',
        'El degradado se construye a la altura de las sienes: más corto en la línea de las sienes y encima de la oreja, mezclado hacia abajo y hacia arriba hasta que no se vea ninguna línea.',
        'La mezcla se refina peine por peine, revisada contra tu patrón de crecimiento para que crezca pareja.',
        'La nuca se degrada y se limpia, el borde frontal se delinea si lo quieres, y terminamos con revisión en el espejo desde todos los ángulos.',
      ],
      serviceLead: 'El degradado medio forma parte de nuestro servicio de ',
      serviceName: 'Corte degradado (Fade)',
      serviceTail: '. Explícalo en español o en inglés — trabajamos en los dos idiomas, en ambas barberías.',
      variations: [
        { name: 'Degradado bajo (low fade)', note: 'la mezcla termina más abajo, alrededor de las orejas; más suave, conserva más cabello en los lados' },
        { name: 'Degradado alto (high fade)', note: 'el degradado más marcado, subido por encima de las sienes' },
        { name: 'Degradado taper bajo (low taper fade)', note: 'solo se degradan las patillas y la nuca; la opción que más dura' },
        { name: 'Degradado al ras (skin fade)', note: 'la mezcla llevada hasta la piel' },
        { name: 'Degradado de sienes (temple fade)', note: 'solo las sienes y la nuca, el degradado más sutil de todos' },
      ],
      faqs: [
        {
          q: '¿El degradado medio es lo mismo que el medium fade?',
          a: 'Sí — «degradado medio» y «mid fade» o «medium fade» son nombres del mismo corte: la línea de la mezcla a la altura de las sienes, entre el bajo y el alto.',
        },
        {
          q: '¿Cuánto dura un degradado medio?',
          a: 'Unas 2 semanas en su punto más definido, y la mayoría de los clientes vuelve cada 2–3 semanas. Un delineado o retoque de nuca entre cortes lo estira todavía más.',
        },
        {
          q: '¿El degradado medio puede bajar hasta la piel?',
          a: 'Sí — ese es el degradado medio al ras: el mismo punto de inicio a la altura de las sienes, con la parte baja de la mezcla hasta la piel. O déjalo con un peine corto abajo para un acabado más suave. Dile a tu barbero cuál quieres.',
        },
        {
          q: '¿Degradado medio o bajo — cuál elijo?',
          a: 'Elige el medio para un contraste visible y definición en las sienes; elige el bajo para un look más suave que conserva más cabello en los lados y crece con más suavidad. Muchos clientes empiezan con el bajo y suben al medio cuando ven cómo les dura un degradado.',
        },
        {
          q: '¿Cuánto cuesta un degradado medio?',
          a: 'No publicamos precios — la respuesta honesta depende del servicio completo en la silla. Llama a cualquiera de las dos barberías y te damos el precio por teléfono: Southchase (407) 470-4846 · Florida Mall (407) 820-4541.',
        },
      ],
      whatsappNote: 'WhatsApp disponible en esta barbería',
      directionsLabel: 'Cómo llegar',
      closingLead: '¿Lo quieres más suave? Mira el degradado bajo en el ',
      closingLinkLabel: 'Directorio de estilos completo',
      closingTail: ' — o tráenos una foto y te decimos honestamente de qué altura es.',
    },
  },
};

/* Inventory position: style-3 is the third Fade (after low fade). */
styles.splice(2, 0, midFade);

/* ——— Helpers (posts.ts pattern) ——— */

export function getStyle(slug: string): StyleEntry {
  const st = styles.find((x) => x.slug === slug);
  if (!st) throw new Error(`styles.ts: no style with slug "${slug}"`);
  return st;
}

export function liveStyles(): StyleEntry[] {
  return styles.filter((x) => x.status === 'live');
}

export function roadmapStyles(): StyleEntry[] {
  return styles.filter((x) => x.status === 'roadmap');
}

/** Roadmap display order = the Tier-1 build order (plan §6); the
    roadmap section shows the NEXT styles in the order they ship. */
export const roadmapOrder: string[] = [
  'goatee',
  'fade-haircut',
  'temple-fade',
  'skin-fade',
];

export function liveStylesByCategory(cat: StyleCategoryId): StyleEntry[] {
  return styles.filter((x) => x.category === cat && x.status === 'live');
}

/** Card thumbnail for a style's hero family (postThumb convention). */
export function styleThumb(style: StyleEntry): string {
  return style.photo ? style.photo.replace(/\.webp$/, '-480.webp') : '';
}
