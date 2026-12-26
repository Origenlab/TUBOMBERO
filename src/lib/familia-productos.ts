export const categoria = {
  label: 'Sistemas contra incendio',
  href: '/productos/sistemas-contra-incendio',
};
const slug = 'boquillas-y-monitores';
export const familia = {
  slug,
  href: `${categoria.href}/${slug}`,
};
export const padres = [{ label: 'Productos', href: '/productos' }, categoria];
