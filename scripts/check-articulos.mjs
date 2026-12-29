import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'ultrahtml';
import { querySelector, querySelectorAll } from 'ultrahtml/selector';

const files = readdirSync('src/content/guias').filter(file => file.endsWith('.md'));
const dist = process.argv[2] ?? 'dist';
for (const file of files) {
  const name = file.slice(0, -3);
  const html = readFileSync(join(dist, 'guias', name + '.html'), 'utf8');
  const document = parse(html);
  const hero = querySelector(document, '.hero');
  const article = querySelector(document, 'article.prosa');
  const sidebar = querySelector(document, 'aside.guia-lateral');
  assert(hero && article && sidebar, name + ' requiere encabezado, cuerpo e índice');
  assert(querySelectorAll(hero, '.hero__right p').length >= 2, name + ' requiere dos párrafos de presentación');
  const order = ['.hero', '.secmenu', '#lectura', '.guia-lateral', '#preguntas-frecuentes', '#guias-relacionadas', '.cierre-guia'];
  let previous = -1;
  for (const selector of order) {
    const node = querySelector(document, selector);
    assert(node && node.loc[0].start > previous, name + ' carece de la sección ordenada ' + selector);
    previous = node.loc[0].start;
  }
  assert(querySelector(document, '#preguntas-frecuentes form'), name + ' carece del formulario de cotización');
  for (const image of querySelectorAll(article, 'img')) {
    assert(image.attributes.alt && image.attributes.width && image.attributes.height, name + ' contiene una imagen de prosa sin descripción o dimensiones');
  }
  assert(!querySelector(hero, 'time'), name + ' muestra una fecha');
  const ids = new Set(querySelectorAll(article, '.prosa h2[id]').map(h => h.attributes.id));
  const anchors = querySelectorAll(article, '#indice a').map(a => a.attributes.href);
  for (const id of ids.size >= 2 ? ids : []) assert(anchors.includes('#' + id), name + ' omite el encabezado ' + id);
  assert(querySelectorAll(sidebar, 'a').some(a => a.attributes.href.startsWith('/guias/')), name + ' carece de lecturas relacionadas');
  assert(querySelector(document, '.cierre-guia a[href="/contacto"]'), name + ' carece de cierre comercial');
}
console.log('check-articulos: ' + files.length + ' guías con encabezado, índice, enlaces y cierre');
