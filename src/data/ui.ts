// Global site constants + UI strings. Tracking IDs carry over unchanged
// (seo-tracking-plan.md §1): GTM GTM-PBVWSGGW · GA4 G-04D0XBCMM7 · Ads AW-11066381386.
//
// Data-layer swap (sanity-wiring.md §6): the values below are the local
// fallback for the Sanity `siteSettings` singleton. With
// PUBLIC_USE_SANITY=1 they are overridden at build time by the fetched
// settings (GTM/GA4/Ads IDs, Instagram, banner alt, trust strip, blog
// band, footer tagline, copyright). The nav labels and other UI strings
// stay in code — they are not part of the settings document.

import { USE_SANITY, fetchSanity } from '../lib/sanity';

export type Lang = 'en' | 'es';

export let GTM_ID = 'GTM-PBVWSGGW';
export let INSTAGRAM_URL = 'https://www.instagram.com/new.barbershoop';
export let BANNER_ALT = {
  en: 'Inside New Barbershop 1 and New Barbershop 2 — both Orlando barber shop locations side by side',
  es: 'Interior de New Barbershop 1 y New Barbershop 2 — ambas barberías de Orlando, una junto a la otra',
};

/* Homepage hero photo (owner-supplied 2026-11-15): ONE interior photo
   (Shop 1) with the combined "New Barber Shop 1 · 2" logo baked into
   its center — the alt says exactly that, never "two shops". */
export const HERO_ALT = {
  en: 'Inside New Barbershop 1 in Orlando — barber chairs, mirrors and ceiling lights, with the New Barber Shop 1 · 2 logo over the center of the photo',
  es: 'Interior de New Barbershop 1 en Orlando — sillas de barbero, espejos y luces en el techo, con el logotipo de New Barber Shop 1 · 2 sobre el centro de la foto',
};

export const ui = {
  en: {
    nav: { home: 'Home', about: 'About', services: 'Services', blog: 'Blog', contact: 'Contact', locations: 'Locations' },
    callToBook: 'Call to Book',
    call: 'Call',
    callShop1: 'Call Southchase',
    callShop2: 'Call Florida Mall',
    /* Sticky-bar-only labels (round-3 L2): the bar is space-critical,
       so it gets its own strings. callShop1/2 above stay untouched —
       they are shared with the location pages and blog call buttons. */
    barCallShop1: 'Call Southchase',
    barCallShop2: 'Call Florida Mall',
    whatsapp: 'WhatsApp Us',
    /* Website-boost batch (2026-12-26, staging): location-page sticky
       bar + open/closed status strings. Times/days arrive pre-formatted
       from the status script in LocationDetailView ('@T'/'@D' tokens
       are baked in by the view via these functions). */
    barDirections: 'Directions',
    statusOpenNow: (time: string) => `Open Now · Closes ${time}`,
    statusClosedToday: (time: string) => `Closed · Opens ${time}`,
    statusClosedTomorrow: (time: string) => `Closed · Opens ${time} Tomorrow`,
    statusClosedDay: (day: string, time: string) => `Closed · Opens ${day} at ${time}`,
    callAt: (time: string) => `Call at ${time}`,
    waMessageUs: 'Message us on WhatsApp',
    /* Feedback pages (2026-12-26, staging): "How was your visit?"
       — one page per shop, linked from the QR cards in the shops
       and discreetly from each location page's visit card.
       COMPLIANCE (owner-approved design): the page NEVER gates
       reviews — no sentiment question, no star widget, no branching.
       Every visitor sees the same three doors at once: Google
       review, private note to the owner, and the make-it-right
       promise. Keep it that way. */
    fbVisitLink: 'How was your visit?',
    fbTitle: (name: string) => `How Was Your Visit? — ${name} | New Barbershop`,
    fbDescription: (name: string, phone: string) =>
      `Tell ${name} in Orlando how your visit went — leave a Google review, send the owner a private note, or get a cut fixed free within 7 days. Call ${phone}.`,
    fbHeading: (name: string) => `How was your visit to ${name}?`,
    fbIntro:
      'Thanks for coming in. Pick whichever door fits — a public review, a private note to the owner, or a fix if something wasn’t right.',
    fbReviewHeading: 'Leave a Google review',
    fbReviewLine:
      'Public reviews on Google help neighbors find us — and they tell us what we’re doing right.',
    fbReviewButton: 'Write a Google Review',
    fbOwnerHeading: 'Tell the owner privately',
    fbOwnerLine:
      'Suggestions, ideas, or anything you’d rather not post publicly — this box goes straight to the owner.',
    fbShopLine: (name: string, area: string) => `You’re writing about: ${name} (${area})`,
    fbNameLabel: 'Your name (optional)',
    fbPhoneLabel: 'Your phone (optional)',
    fbMessageLabel: 'Your message',
    fbSendButton: 'Send to the Owner',
    fbThanks: 'Thank you — your message went straight to the owner. We read every one.',
    fbErrorLead: 'Sorry — your message couldn’t go through. Please call us at',
    fbFixHeading: 'Something wrong? We’ll make it right',
    fbFixLine:
      'If your cut isn’t right, come back within 7 days and we’ll fix it free — no fuss. Call us and we’ll take care of you.',
    readReviews: 'Read all our Google reviews',
    reviewsHeading: 'What Our Customers Say',
    googleReviewsSuffix: 'Google reviews',
    getDirections: 'Get Directions',
    /* Shop-named directions labels for the Services page (round-3 2c):
       the bare getDirections label would be ambiguous there because
       both shops appear side by side with no card context. */
    directionsShop1: 'Get Directions — Southchase',
    directionsShop2: 'Get Directions — Florida Mall',
    visitShop1: 'Visit the Southchase page →',
    visitShop2: 'Visit the Florida Mall page →',
    alsoVisit: 'Also visit',
    hoursHeading: 'Hours',
    faqHeading: 'Questions, Answered',
    servicesAtGlance: 'Our Services',
    photosHeading: 'Inside the Shop',
    blogBandHeading: 'Grooming Tips, Styles & Shop News',
    blogBandLine: 'Fresh grooming tips and style ideas from our barbers — check out the New Barbershop blog.',
    blogBandButton: 'Read Our Blog',
    trustStrip: 'FAMILY-RUN SINCE 2003 · 1,400+ GOOGLE REVIEWS · OPEN 7 DAYS A WEEK · ENGLISH & ESPAÑOL',
    footerTagline: 'Family-run barber shops in Orlando — two locations on South Orange Blossom Trail.',
    copyright: 'Copyright © 2026 La Maxima LLC',
    seeWork: (n: number) => `See our work & photos — Shop ${n} on Google`,
    callForPrices: 'Call for Prices',
    learnMore: 'Learn More',
    /* Upgrade (2026-11-16): Services "View All" toggle labels — the
       expand label is the exact string the Upgrade spec prescribes;
       the collapse label is its natural counterpart. */
    viewAllServices: 'View All Services',
    showFewerServices: 'Show Fewer Services',
    readMore: 'Read More',
    showLess: 'Show Less',
    readPost: 'Read more →',
    /* Swipe-affordance label above the mobile swipe rows (owner
       add-on 2026-11-16): visual cue only, aria-hidden in markup. */
    swipeHint: 'Swipe to explore →',
    /* Premium design item 7 (2026-11-16): Yellowtail eyebrow labels
       for the section-heading block (eyebrow + H2) on major
       sections. Short script labels in the established style of
       the Services/About page eyebrows ('Grooming Excellence');
       decorative — the H2 right below carries the real words. */
    eyebrows: {
      work: 'Real Cuts, Real Clients',
      locations: 'Two Shops, One Family',
      services: 'Grooming Excellence',
      story: 'Since 2003',
      experience: 'Why Choose Us',
      howItWorks: 'Walk-Ins Welcome',
      reviews: 'Word of Mouth',
      blog: 'Tips & Styles',
      visit: 'Visit Us',
      contact: 'Call or Walk In',
      values: 'How We Work',
      team: 'Our Barbers',
    },
    ourLocations: 'Our Locations',
    backToBlog: '← Back to the blog',
    skipToContent: 'Skip to content',
    backToTop: 'Back to top',
    accessibility: 'Accessibility',
    seeServices: 'See our Services',
    contactUs: 'Contact page',
    relatedHeading: 'Related Articles',
    visitUs: 'Visit Us',
    photoViewer: 'Photo viewer',
    closeViewer: 'Close photo viewer',
    prevPhoto: 'Previous photo',
    nextPhoto: 'Next photo',
    viewLarger: (label: string) => `View larger photo: ${label}`,
    /* Accessible names (round-3 Item 3b): EN values are byte-identical
       to the strings previously hardcoded in the templates; ES values
       localize them. */
    ariaHome: 'New Barbershop — Home',
    ariaMainNav: 'Main',
    ariaMenu: 'Menu',
    ariaStars: '5 stars',
  },
  es: {
    nav: { home: 'Inicio', about: 'Nosotros', services: 'Servicios', blog: 'Blog', contact: 'Contacto', locations: 'Ubicaciones' },
    callToBook: 'Llama para reservar',
    call: 'Llamar',
    callShop1: 'Llamar a Southchase',
    callShop2: 'Llamar a Florida Mall',
    /* Sticky-bar-only labels (round-3 L2, owner decision 2026-11-16):
       shorter than callShop1/2 so they fit the bar on one line at
       320px; the longer forms stay on location pages and blog buttons. */
    barCallShop1: 'Llamar a Southchase',
    barCallShop2: 'Llamar a Florida Mall',
    whatsapp: 'Escríbenos por WhatsApp',
    /* Website-boost batch (2026-12-26, staging): ver las notas en EN. */
    barDirections: 'Cómo llegar',
    statusOpenNow: (time: string) => `Abierto ahora · Cierra a las ${time}`,
    statusClosedToday: (time: string) => `Cerrado · Abre hoy a las ${time}`,
    statusClosedTomorrow: (time: string) => `Cerrado · Abre mañana a las ${time}`,
    statusClosedDay: (day: string, time: string) =>
      `Cerrado · Abre el ${day.charAt(0).toLowerCase() + day.slice(1)} a las ${time}`,
    callAt: (time: string) => `Llama a las ${time}`,
    waMessageUs: 'Escríbenos por WhatsApp',
    /* Feedback pages (2026-12-26, staging): ver las notas de
       cumplimiento en EN — la página NUNCA filtra reseñas; todos
       los visitantes ven las mismas tres opciones a la vez. */
    fbVisitLink: '¿Cómo fue tu visita?',
    fbTitle: (name: string) => `¿Cómo fue tu visita? — ${name} | New Barbershop`,
    fbDescription: (name: string, phone: string) =>
      `Cuéntale a ${name} en Orlando cómo fue tu visita: deja una reseña en Google, envía una nota privada al dueño o arregla tu corte gratis dentro de 7 días. Llama al ${phone}.`,
    fbHeading: (name: string) => `¿Cómo fue tu visita a ${name}?`,
    fbIntro:
      'Gracias por visitarnos. Elige la opción que prefieras: una reseña pública, una nota privada para el dueño o un arreglo si algo no quedó bien.',
    fbReviewHeading: 'Deja una reseña en Google',
    fbReviewLine:
      'Las reseñas públicas en Google ayudan a que más vecinos nos encuentren — y nos dicen qué estamos haciendo bien.',
    fbReviewButton: 'Escribir una reseña en Google',
    fbOwnerHeading: 'Cuéntale al dueño en privado',
    fbOwnerLine:
      'Sugerencias, ideas o lo que prefieras no publicar — este buzón llega directo al dueño.',
    fbShopLine: (name: string, area: string) => `Estás escribiendo sobre: ${name} (${area})`,
    fbNameLabel: 'Tu nombre (opcional)',
    fbPhoneLabel: 'Tu teléfono (opcional)',
    fbMessageLabel: 'Tu mensaje',
    fbSendButton: 'Enviar al dueño',
    fbThanks: 'Gracias — tu mensaje llegó directo al dueño. Leemos todos.',
    fbErrorLead: 'Lo sentimos — tu mensaje no pudo enviarse. Por favor llámanos al',
    fbFixHeading: '¿Algo salió mal? Lo arreglamos',
    fbFixLine:
      'Si tu corte no quedó bien, vuelve dentro de los 7 días y te lo arreglamos gratis, sin complicaciones. Llámanos y nos encargamos.',
    readReviews: 'Lee todas nuestras reseñas de Google',
    reviewsHeading: 'Lo que dicen nuestros clientes',
    googleReviewsSuffix: 'reseñas de Google',
    getDirections: 'Cómo llegar',
    directionsShop1: 'Cómo llegar — Southchase',
    directionsShop2: 'Cómo llegar — Florida Mall',
    visitShop1: 'Visita la página de Southchase →',
    visitShop2: 'Visita la página de Florida Mall →',
    alsoVisit: 'Visita también',
    hoursHeading: 'Horario',
    faqHeading: 'Preguntas Frecuentes',
    servicesAtGlance: 'Nuestros servicios',
    photosHeading: 'Dentro de la barbería',
    blogBandHeading: 'Consejos de cuidado, estilos y novedades de la barbería',
    blogBandLine: 'Consejos frescos de cuidado personal e ideas de estilo de nuestros barberos — visita el blog de New Barbershop.',
    blogBandButton: 'Lee nuestro blog',
    trustStrip: 'NEGOCIO FAMILIAR DESDE 2003 · MÁS DE 1,400 RESEÑAS DE GOOGLE · ABIERTO LOS 7 DÍAS DE LA SEMANA · INGLÉS & ESPAÑOL',
    footerTagline: 'Barberías familiares en Orlando — dos ubicaciones sobre South Orange Blossom Trail.',
    copyright: 'Copyright © 2026 La Maxima LLC',
    seeWork: (n: number) => `Mira nuestro trabajo y fotos — New Barbershop ${n} en Google`,
    callForPrices: 'Llama para consultar precios',
    learnMore: 'Conoce más',
    viewAllServices: 'Ver todos los servicios',
    showFewerServices: 'Ver menos servicios',
    readMore: 'Leer más',
    showLess: 'Mostrar menos',
    readPost: 'Leer más →',
    swipeHint: 'Desliza para explorar →',
    /* Item 7: section eyebrows (see EN note). */
    eyebrows: {
      work: 'Clientes reales, cortes reales',
      locations: 'Dos barberías, una familia',
      services: 'Excelencia en cuidado personal',
      story: 'Desde 2003',
      experience: 'Por qué elegirnos',
      howItWorks: 'Sin cita previa',
      reviews: 'De boca en boca',
      blog: 'Consejos y estilos',
      visit: 'Visítanos',
      contact: 'Llama o ven sin cita',
      values: 'Cómo trabajamos',
      team: 'Nuestros barberos',
    },
    ourLocations: 'Nuestras ubicaciones',
    backToBlog: '← Volver al blog',
    skipToContent: 'Saltar al contenido',
    backToTop: 'Volver arriba',
    accessibility: 'Accesibilidad',
    seeServices: 'Ver nuestros Servicios',
    contactUs: 'página de Contacto',
    relatedHeading: 'Artículos relacionados',
    visitUs: 'Visítanos',
    photoViewer: 'Visor de fotos',
    closeViewer: 'Cerrar el visor de fotos',
    prevPhoto: 'Foto anterior',
    nextPhoto: 'Foto siguiente',
    viewLarger: (label: string) => `Ver la foto más grande: ${label}`,
    ariaHome: 'New Barbershop — Inicio',
    ariaMainNav: 'Principal',
    ariaMenu: 'Menú',
    ariaStars: '5 estrellas',
  },
};

/**
 * Spanish slugs for the core pages (seo-tracking-plan.md §2.1). Callers
 * always pass the canonical (EN) slug; `path()` translates for ES.
 * Blog posts keep the same slug in both languages under /blog/.
 */
const ES_SLUGS: Record<string, string> = {
  services: 'servicios',
  about: 'nosotros',
  accessibility: 'accesibilidad',
  contact: 'contacto',
  locations: 'ubicaciones',
  'locations/new-barbershop-1': 'ubicaciones/new-barbershop-1',
  'locations/new-barbershop-2': 'ubicaciones/new-barbershop-2',
  /* Feedback pages (2026-12-26, staging): ES section name is
     'comentarios', mirroring the other translated core sections. */
  'feedback/new-barbershop-1': 'comentarios/new-barbershop-1',
  'feedback/new-barbershop-2': 'comentarios/new-barbershop-2',
  /* Style Directory (2026-12-28, staging): ES section name is
     'estilos'; style slugs stay shared across locales, exactly like
     the blog. */
  styles: 'estilos',
  'styles/low-taper-fade': 'estilos/low-taper-fade',
  'styles/low-fade': 'estilos/low-fade',
  'styles/mid-fade': 'estilos/mid-fade',
};

/** Path helper: EN is unprefixed, ES lives under /es/ with translated slugs. */
export function path(lang: Lang, slug: string): string {
  const clean = slug.replace(/^\/+|\/+$/g, '');
  const seg = lang === 'es' ? (ES_SLUGS[clean] ?? clean) : clean;
  const base = seg ? `/${seg}/` : '/';
  return lang === 'es' ? `/es${base}` : base;
}

/** The same page in the other language (for the switcher + hreflang). */
export function altPath(lang: Lang, slug: string): string {
  return path(lang === 'en' ? 'es' : 'en', slug);
}

// ——— Sanity swap (wiring guide §6, Site settings query verbatim) ———
const SETTINGS_QUERY = `*[_type == "siteSettings" && _id == "siteSettings"][0] {
  businessName, instagramUrl, gtmId, ga4Id, adsId,
  trustStrip, blogBand, footerTagline, copyright, bannerAlt, defaultSeo
}`;

interface SiteSettings {
  businessName: string;
  instagramUrl: string;
  gtmId: string;
  ga4Id: string;
  adsId: string;
  trustStrip: { en: string; es: string };
  blogBand: {
    heading: { en: string; es: string };
    line: { en: string; es: string };
    buttonLabel: { en: string; es: string };
  };
  footerTagline: { en: string; es: string };
  copyright: string;
  bannerAlt: { en: string; es: string };
}

if (USE_SANITY) {
  const settings = await fetchSanity<SiteSettings>('siteSettings', SETTINGS_QUERY);
  if (settings && settings.gtmId) {
    GTM_ID = settings.gtmId;
    INSTAGRAM_URL = settings.instagramUrl;
    BANNER_ALT = settings.bannerAlt;
    for (const lang of ['en', 'es'] as const) {
      ui[lang].trustStrip = settings.trustStrip[lang];
      ui[lang].blogBandHeading = settings.blogBand.heading[lang];
      ui[lang].blogBandLine = settings.blogBand.line[lang];
      ui[lang].blogBandButton = settings.blogBand.buttonLabel[lang];
      ui[lang].footerTagline = settings.footerTagline[lang];
      ui[lang].copyright = settings.copyright;
    }
    console.log('[sanity] siteSettings: applied to layout constants + UI strings');
  } else {
    console.error(
      '[sanity] siteSettings: fetch missing/incomplete — using LOCAL settings',
    );
  }
}
