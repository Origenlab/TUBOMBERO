import { getImage } from 'astro:assets';
import { img } from '@lib/images';

export const tamanosVisor = '(min-width: 1024px) 560px, (min-width: 768px) 688px, calc(100vw - 32px)';

export function vistaPrincipal(archivo: string) {
  return getImage({ src: img(archivo), width: 800, height: 600, widths: [480, 800], format: 'avif', quality: 60 });
}
