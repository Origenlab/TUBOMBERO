import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { parse, TEXT_NODE } from 'ultrahtml';
import { querySelector, querySelectorAll } from 'ultrahtml/selector';
import { decodeHTML } from 'entities';

const dist = path.resolve(process.argv[2] ?? 'dist');
const fallos = [];
const preguntas = new Map();
const respuestas = new Map();
let paginas = 0;
let pares = 0;

function crudo(nodo) {
  if (nodo?.type === TEXT_NODE) return nodo.value;
  return (nodo?.children ?? []).map(crudo).join('');
}

const normalizar = texto => texto.replace(/\s+/g, ' ').trim();
const visible = nodo => normalizar(decodeHTML(crudo(nodo)));

function* objetos(valor) {
  if (!valor || typeof valor !== 'object') return;
  yield valor;
  for (const hijo of Object.values(valor)) yield* objetos(hijo);
}

function registrar(indice, texto, ruta) {
  const clave = texto.normalize('NFC').toLocaleLowerCase('es-MX');
  if (!indice.has(clave)) indice.set(clave, new Set());
  indice.get(clave).add(ruta);
}

function revisar(archivo) {
  const ruta = path.relative(dist, archivo);
  if (/^(google.*|yandex_.*|BingSiteAuth.*)\.html$/i.test(path.basename(ruta))) return;
  const doc = parse(readFileSync(archivo, 'utf8'));
  if (querySelector(doc, 'meta[http-equiv="refresh"]')) return;
  const robots = querySelector(doc, 'meta[name="robots"]')?.attributes.content ?? '';
  if (/\bnoindex\b/i.test(robots) && !/^productos\/[^/]+\.html$/.test(ruta)) return;
  paginas++;
  const modulos = querySelectorAll(doc, 'section[data-fwc-modulo]');
  if (modulos.length !== 1 || !querySelector(modulos[0] ?? doc, 'form[data-whatsapp]')) {
    fallos.push(`${ruta}: se requiere un módulo de preguntas con formulario WhatsApp`);
  }
  const items = querySelectorAll(doc, 'details.faq__item').map(item => [
    visible(querySelector(item, 'summary')), visible(querySelector(item, '.faq__a')),
  ]);
  pares += items.length;
  if (items.length < 8) fallos.push(`${ruta}: ${items.length} preguntas visibles, mínimo ocho`);
  if (new Set(items.map(([q]) => q)).size !== items.length) fallos.push(`${ruta}: pregunta repetida dentro de la página`);
  for (const [q, a] of items) {
    if (!q || !a || /<\/?[a-z][^>]*>/i.test(q + a)) fallos.push(`${ruta}: pregunta o respuesta vacía o con etiquetas HTML`);
    registrar(preguntas, q, ruta);
    registrar(respuestas, a, ruta);
  }
  const esquemas = querySelectorAll(doc, 'script[type="application/ld+json"]').flatMap(script =>
    [...objetos(JSON.parse(crudo(script)))].filter(obj => [obj['@type']].flat().includes('FAQPage')));
  if (esquemas.length !== 1) return fallos.push(`${ruta}: ${esquemas.length} nodos FAQPage`);
  const entidades = esquemas[0].mainEntity;
  if (!Array.isArray(entidades) || entidades.length !== items.length) return fallos.push(`${ruta}: FAQPage y acordeón tienen distintos elementos`);
  entidades.forEach((entrada, i) => {
    const [q, a] = items[i];
    if (entrada?.['@type'] !== 'Question' || entrada?.acceptedAnswer?.['@type'] !== 'Answer' ||
      entrada.name !== q || entrada.acceptedAnswer.text !== a) fallos.push(`${ruta}: FAQPage difiere de la pregunta visible ${i + 1}`);
  });
}

if (!existsSync(path.join(dist, 'index.html'))) throw new Error(`Falta el build en ${dist}`);
for (const archivo of readdirSync(dist, { recursive: true }).filter(archivo => archivo.endsWith('.html'))) {
  try { revisar(path.join(dist, archivo)); }
  catch (error) { fallos.push(`${archivo}: ${error.message}`); }
}
if (!paginas) fallos.push('Ninguna página revisada');
for (const [q, rutas] of preguntas) if (rutas.size > 3) fallos.push(`Pregunta en ${rutas.size} páginas: ${q} [${[...rutas].join(', ')}]`);
for (const [a, rutas] of respuestas) if (rutas.size > 1) fallos.push(`Respuesta repetida: ${a} [${[...rutas].join(', ')}]`);
for (const fallo of fallos) console.error(fallo);
console.log(`check-faq: ${paginas} páginas, ${pares} preguntas visibles, ${fallos.length} fallos`);
process.exitCode = fallos.length ? 1 : 0;
