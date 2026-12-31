// Banners de la barra lateral. Cada uno lleva a una página propia del sitio;
// el titular y el apoyo salen de lo que esa página ya dice.
export interface BannerLateral {
  id: string;
  titular: string;
  apoyo: string;
  /** Palabra clave de la página de destino. */
  ancla: string;
  href: string;
  alt: string;
  /** Se comparan con la dirección de la página: primero el producto, después la ocasión. */
  producto?: RegExp;
  ocasion?: RegExp;
}

export const BANNERS: BannerLateral[] = [
  { id: 'equipo', titular: 'Protección de cabeza a pies', apoyo: 'Cascos, trajes, guantes, botas y respiración.', ancla: 'Equipo de protección para bomberos', href: '/productos/equipo-para-bomberos-y-brigadas', alt: 'Trajes y cascos de bombero ordenados en los casilleros de una estación', producto: /(?:^|-)(?:monitores)(?=-|$)/ },
  { id: 'extintores', titular: 'Un agente para cada riesgo', apoyo: 'Polvo químico seco, CO₂, espuma AFFF y agua.', ancla: 'Extintores contra incendio', href: '/productos/extintores-y-emergencia', alt: 'Tres extintores rojos en el piso junto a un gabinete', producto: /(?:^|-)(?:carga-de-fuego)(?=-|$)/ },
  { id: 'gabinetes', titular: 'Listo y visible en cada nivel', apoyo: 'Gabinetes, hidrantes y estaciones de manguera.', ancla: 'Gabinetes e hidrantes', href: '/productos/gabinetes-e-hidrantes', alt: 'Gabinete rojo empotrado en el pasillo de un edificio', producto: /(?:^|-)(?:puertas-cortafuego)(?=-|$)/ },
  { id: 'herramientas', titular: 'Para abrir paso y ventilar', apoyo: 'Barras Halligan, hachas, ganchos y pértigas.', ancla: 'Herramientas para bomberos', href: '/productos/herramientas-para-bomberos', alt: 'Hacha y barra de entrada forzada apoyadas en un muro', producto: /(?:^|-)(?:halligan)(?=-|$)/ },
  { id: 'red', titular: 'Agua donde se necesita', apoyo: 'Mangueras, boquillas, válvulas y conexiones.', ancla: 'Red contra incendios', href: '/productos/sistemas-contra-incendio', alt: 'Bombero con una manguera en operación frente a su unidad', producto: /(?:^|-)(?:red)(?=-|$)/ },
  { id: 'rescate', titular: 'Trasladar con seguridad', apoyo: 'Cuerdas, arneses, camillas y botiquines.', ancla: 'Equipo de rescate para brigadas', href: '/productos/rescate-y-accesorios', alt: 'Dos rescatistas bajan una camilla por la fachada de un edificio', producto: /(?:^|-)(?:rescate)(?=-|$)/ },
  { id: 'deteccion', titular: 'Tiempo para evacuar', apoyo: 'Detectores, paneles, sirenas y estrobos.', ancla: 'Detección y alarma de incendios', href: '/productos/deteccion-y-alarma', alt: 'Detectores de humo blancos en un plafón', producto: /(?:^|-)(?:materiales-resistentes-al-fuego)(?=-|$)/ },
  { id: 'brigadas', titular: 'Una brigada que sabe actuar', apoyo: 'Asesoría, instalación, mantenimiento y capacitación.', ancla: 'Servicios contra incendios', href: '/servicios', alt: 'Brigada con uniforme azul revisa un extintor en un pasillo', producto: /(?:^|-)(?:brigada|brigadas)(?=-|$)/ },
  { id: 'boquillas', titular: '¿Tu red puede alimentarla?', apoyo: 'Compara seis equipos antes de comprar.', ancla: 'Boquillas y monitores contra incendio', href: '/productos/sistemas-contra-incendio/boquillas-y-monitores', alt: 'Boquilla negra con empuñadura roja sobre una mesa de taller', producto: /(?:^|-)(?:boquillas)(?=-|$)/ },
  { id: 'sectores', titular: 'Tu sector tiene sus riesgos', apoyo: 'Industria, comercio, salud, logística y energía.', ancla: 'Prevención de incendios por sector', href: '/sectores', alt: 'Trabajador revisa el equipo contra incendio de una nave', producto: /(?:^|-)(?:pintura-intumescente)(?=-|$)/ },
];

/** Páginas breves donde la barra ya rebasa al texto: otro bloque solo alargaría el hueco. */
const SIN_BANNER = new Set([
  '/directorio/aguascalientes',
  '/directorio/campeche',
  '/directorio/chihuahua',
  '/directorio/colima',
  '/directorio/durango',
]);

const limpia = (ruta: string) => ruta.replace(/#.*$/, '').replace(/\.html$/, '').replace(/\/+$/, '') || '/';

/** Primero por producto y después por ocasión; si ninguno coincide, reparte según la dirección. Nunca enlaza a la página actual. */
export function elegirBanner(ruta: string, excluir: string[] = []): BannerLateral | undefined {
  const actual = limpia(ruta);
  if (SIN_BANNER.has(actual)) return undefined;
  const fuera = new Set([actual, ...excluir.map(limpia)]);
  const libres = BANNERS.filter((b) => !fuera.has(limpia(b.href)));
  const slug = actual.split('/').pop() ?? '';
  const suma = [...actual].reduce((t, c) => t + c.charCodeAt(0), 0);
  // Entre varios productos gana el que se nombra antes en la dirección.
  const nombrado = libres
    .map((b) => ({ b, en: b.producto ? slug.search(b.producto) : -1 }))
    .filter((x) => x.en >= 0)
    .sort((x, y) => x.en - y.en)[0]?.b;
  return nombrado ?? libres.find((b) => b.ocasion?.test(slug)) ?? libres[suma % libres.length];
}
