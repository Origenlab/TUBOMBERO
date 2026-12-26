import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES } from '@config/site';

const guideCategorySlugs = CATEGORIES.map((category) => category.slug) as [string, ...string[]];

const guias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guias' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().max(60),
    description: z.string().min(140).max(160),
    keyword: z.string(),
    secondary: z.array(z.string()),
    updated: z.coerce.date(),
    excerpt: z.string(),
    related: z.array(z.string()).min(1).max(3),
    faq: z.array(z.object({ question: z.string(), answer: z.string() }).strict()).min(3),
    noindex: z.boolean().default(false),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    category: z.enum(guideCategorySlugs).optional(),
  }).strict().refine((data) => !data.image || Boolean(data.imageAlt), {
    message: 'imageAlt es obligatorio cuando una guía tiene image',
    path: ['imageAlt'],
  }),
});

const l2SectionBase = {
  id: z.string(),
  eyebrow: z.string(),
  title: z.string(),
  accent: z.string().optional(),
  desc: z.string(),
  body: z.array(z.string()).min(2).max(3),
};

const l2MenuItem = z.preprocess((value) => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return value;
  const record = value as Record<string, unknown>;
  const extraKeys = Object.keys(record).filter((key) => !['label', 'href', 'sub'].includes(key));
  if (extraKeys.length === 0) return value;
  return {
    label: record.label,
    href: record.href,
    sub: [record.sub, ...extraKeys].filter(Boolean).join(', '),
  };
}, z.object({
  label: z.string(),
  href: z.string(),
  sub: z.string().optional(),
}).strict());

const sectorSlugs = [
  'industria-manufactura', 'construccion-infraestructura', 'comercio-oficinas', 'hospitalidad-salud',
  'proteccion-civil-bomberos', 'almacenes-logistica', 'educacion-gobierno', 'energia-petroquimica',
] as const;

const sectorDetailItem = z.object({
  slug: z.enum(sectorSlugs),
  summary: z.string(),
  points: z.array(z.string()).length(3),
  links: z.array(z.object({ label: z.string(), href: z.string() }).strict()).min(1).max(3),
}).strict();

const paginas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/paginas' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().max(60),
    description: z.string().min(140).max(160),
    keyword: z.string(),
    secondary: z.array(z.string()),
    intent: z.enum(['informacional', 'comercial', 'transaccional', 'navegacional']),
    breadcrumb: z.string(),
    schema: z.enum(['collection', 'page', 'service']),
    updated: z.coerce.date(),
    noindex: z.boolean().default(false),
    hero: z.object({
      badge: z.string(),
      title: z.string(),
      accent: z.string().optional(),
      after: z.string().optional(),
      paragraphs: z.array(z.string()).length(2),
      ctas: z.array(z.object({
        text: z.string(),
        href: z.string(),
        variant: z.enum(['primary', 'outline']).optional(),
      }).strict()),
    }).strict(),
    menu: z.object({
      items: z.array(l2MenuItem),
      cta: z.object({
        label: z.string(),
        href: z.string(),
        sub: z.string().optional(),
      }).strict(),
    }).strict(),
    sections: z.array(z.discriminatedUnion('type', [
      z.object({ type: z.literal('categories'), ...l2SectionBase }).strict(),
      z.object({ type: z.literal('services'), ...l2SectionBase }).strict(),
      z.object({ type: z.literal('sectors'), ...l2SectionBase }).strict(),
      z.object({ type: z.literal('states'), ...l2SectionBase }).strict(),
      z.object({
        type: z.literal('sectorDetails'),
        ...l2SectionBase,
        items: z.array(sectorDetailItem).length(8).refine(
          (items) => new Set(items.map((item) => item.slug)).size === items.length,
          'Los sectores no pueden repetir slug',
        ),
      }).strict(),
      z.object({
        type: z.literal('stages'),
        ...l2SectionBase,
        items: z.array(z.object({
          title: z.string(),
          desc: z.string(),
          links: z.array(z.object({ label: z.string(), href: z.string() }).strict()),
        }).strict()),
      }).strict(),
      z.object({ type: z.literal('feature'), id: z.string(), category: z.enum(guideCategorySlugs) }).strict(),
      z.object({ type: z.literal('prose'), ...l2SectionBase }).strict(),
      z.object({ type: z.literal('guides'), ...l2SectionBase }).strict(),
      z.object({
        type: z.literal('faq'),
        ...l2SectionBase,
        help: z.object({
          eyebrow: z.string(),
          title: z.string(),
          text: z.string(),
          links: z.array(z.object({
            label: z.string(),
            href: z.string(),
            variant: z.enum(['primary', 'outline']).optional(),
          }).strict()).min(1).max(2),
        }).strict().optional(),
        items: z.array(z.object({ question: z.string(), answer: z.string() }).strict()),
      }).strict(),
    ])),
  }).strict(),
});

const texto = z.string().trim().min(1);
const slugProducto = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const campoValor = z.object({ campo: texto, valor: texto }).strict();

const productos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/productos' }),
  schema: z.object({
    marca: texto,
    modelo: texto,
    nombre: texto,
    title: texto.max(60),
    description: texto.min(100).max(155),
    h1: texto,
    resumen: texto,
    imagenes: z.array(z.object({
      src: texto, alt: texto, pie: z.literal('Imagen ilustrativa, no es fotografía del producto'),
    }).strict()).length(3),
    datosClave: z.array(campoValor).min(1),
    requisitos: z.array(z.object({
      tema: z.enum(['Agua', 'Presión', 'Conexión', 'Espuma', 'Operación']),
      dato: texto, fuente: texto, comoComprobarlo: texto,
    }).strict()).length(5).refine(filas => new Set(filas.map(fila => fila.tema)).size === 5,
      'Los requisitos deben cubrir agua, presión, conexión, espuma y operación'),
    practica: z.array(z.object({ paso: texto, detalle: texto, fuente: texto }).strict()).min(1),
    especificaciones: z.array(campoValor).min(1),
    numerosParte: z.array(z.object({ numero: texto, descripcion: texto }).strict()),
    documentos: z.array(texto).min(1),
    faq: z.array(z.object({ question: texto, answer: texto }).strict()).min(1),
    relacionados: z.array(slugProducto),
    opcionesFormulario: z.array(texto),
    selector: z.object({
      caudal: z.array(z.enum(['mano', 'medio', 'alto'])).min(1),
      espuma: z.array(z.enum(['accesorio', 'autoeductora'])).min(1),
    }).strict(),
    comparativa: z.object({
      caudal: texto, presion: texto, entrada: texto, peso: texto, documento: texto,
    }).strict(),
  }).strict(),
});

export const collections = { guias, paginas, productos };
