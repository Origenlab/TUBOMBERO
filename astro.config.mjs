// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';

/** @param {import('hast').ElementContent} node @returns {import('hast').Text | undefined} */
function firstLinkText(node) {
  if (node.type === 'text' && node.value.trim()) return node;
  if (node.type === 'element') {
    for (const child of node.children) {
      const text = firstLinkText(child);
      if (text) return text;
    }
  }
}

const categorySlugs = [
  'extintores-y-emergencia',
  'sistemas-contra-incendio',
  'gabinetes-e-hidrantes',
  'deteccion-y-alarma',
  'equipo-para-bomberos-y-brigadas',
  'herramientas-para-bomberos',
  'rescate-y-accesorios',
  'senalizacion-y-evacuacion',
];

export default defineConfig({
  site: 'https://tubombero.com',
  output: 'static',
  trailingSlash: 'never',
  scopedStyleStrategy: 'class',
  compressHTML: true,
  markdown: {
    processor: satteri({
      hastPlugins: [{
        name: 'inicial-de-enlace',
        element: {
          filter: ['a'],
          visit(node, context) {
            const text = firstLinkText(node);
            if (text && /^\s*\p{Ll}/u.test(text.value)) {
              context.setField(text, 'value', text.value.replace(/^\s*\p{Ll}/u, initial => initial.toLocaleUpperCase('es-MX')));
            }
          },
        },
      }],
    }),
  },
  build: { format: 'file', inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: (file) => file.endsWith('.js') ? false : undefined } },
  redirects: Object.fromEntries(categorySlugs.map((slug) => [`/productos/categoria/${slug}`, `/productos/${slug}`])),
  integrations: [sitemap({
    filter: (page) => !categorySlugs.some((slug) => page.endsWith(`/productos/${slug}`)) && !/\/(cookies|privacidad|terminos)$/.test(page),
    serialize(item) {
      if (item.url === 'https://tubombero.com/') {
        item.priority = 1;
        item.changefreq = /** @type {any} */ ('weekly');
      } else if (item.url.includes('/productos/')) {
        item.priority = .7;
        item.changefreq = /** @type {any} */ ('monthly');
      } else {
        item.priority = .6;
        item.changefreq = /** @type {any} */ ('monthly');
      }
      return item;
    },
  })],
});
