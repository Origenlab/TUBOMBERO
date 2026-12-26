import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse, TEXT_NODE } from 'ultrahtml';
import { querySelector as uno, querySelectorAll as todos } from 'ultrahtml/selector';
import { decodeHTML } from 'entities';

const dist = process.argv[2] ?? 'dist';
const familia = 'productos/sistemas-contra-incendio/boquillas-y-monitores';
const origen = 'https://tubombero.com';
const pie = 'Imagen ilustrativa, no es fotografía del producto';

function textoCrudo(nodo) {
  if (nodo?.type === TEXT_NODE) return nodo.value;
  return (nodo?.children ?? []).map(textoCrudo).join('');
}
const texto = nodo => decodeHTML(textoCrudo(nodo)).replace(/\s+/g, ' ').trim();

function* objetos(valor) {
  if (!valor || typeof valor !== 'object') return;
  yield valor;
  for (const hijo of Object.values(valor)) yield* objetos(hijo);
}

function revisar(archivo) {
  const doc = parse(readFileSync(archivo, 'utf8'));
  for (const [id, titulo, fila] of [
    ['requisitos', 'Lo que tu empresa necesita antes de pedirlo', 'dd'],
    ['practica', 'Primera práctica de la brigada', 'li'],
  ]) {
    const seccion = uno(doc, `section[aria-labelledby="${id}"]`);
    assert(seccion && texto(uno(seccion, `h2#${id}`)) === titulo && texto(uno(seccion, fila)), `Falta contenido de ${id}`);
  }
  assert.deepEqual(todos(doc, 'fieldset figure').map(figura => texto(uno(figura, 'figcaption'))), [pie, pie, pie], 'Pies de imagen ilustrativa');
  const visibles = todos(doc, 'details.faq__item').map(item => [texto(uno(item, 'summary')), texto(uno(item, 'div p'))]);
  assert(visibles.length, 'FAQ visible vacía');
  let faqPages = 0;
  for (const script of todos(doc, 'script[type="application/ld+json"]')) {
    for (const obj of objetos(JSON.parse(textoCrudo(script)))) {
      const tipos = [obj['@type']].flat();
      assert(!tipos.includes('Product'), 'JSON-LD Product');
      if (!tipos.includes('FAQPage')) continue;
      assert.equal(++faqPages, 1, 'FAQPage duplicado');
      assert.deepEqual(obj.mainEntity.map(p => [p.name, p.acceptedAnswer.text]), visibles, 'FAQPage difiere del FAQ visible');
    }
  }
  for (const enlace of todos(doc, 'a[href]')) {
    const { hostname } = new URL(decodeHTML(enlace.attributes.href), origen);
    assert(!hostname.split('.').some(p => ['akronbrass', 'nationalfoam', 'national-foam', 'rosenbauer'].includes(p)), `Enlace al fabricante ${hostname}`);
  }
  assert(!/distribuidor\s+autorizado/i.test(texto(doc)), 'Mención de distribuidor autorizado');
}

assert(existsSync(join(dist, 'index.html')), 'Falta la compilación');
const esperados = readdirSync('src/content/productos').filter(p => p.endsWith('.md')).map(p => p.slice(0, -3)).sort();
const carpeta = join(dist, familia);
const fichas = existsSync(carpeta) ? readdirSync(carpeta).filter(p => p.endsWith('.html')).sort() : [];
assert.deepEqual(fichas, esperados.map(p => p + '.html'), 'Las rutas difieren de la colección');
assert.equal(existsSync(carpeta + '.html'), Boolean(esperados.length), 'La familia debe existir solo si tiene productos');
if (esperados.length) {
  const urls = new Set(readdirSync(dist).filter(p => /^sitemap-.*\.xml$/.test(p)).flatMap(p =>
    todos(parse(readFileSync(join(dist, p), 'utf8')), 'loc').map(texto)));
  const base = `${origen}/${familia}`;
  for (const url of [base, ...esperados.map(p => `${base}/${p}`)]) assert(urls.has(url), `Falta en sitemap: ${url}`);
}
for (const ficha of fichas) {
  try { revisar(join(carpeta, ficha)); }
  catch (error) { throw new Error(`${ficha}: ${error.message}`, { cause: error }); }
}
console.log(`check-productos: ${fichas.length} fichas revisadas, 0 fallos`);
