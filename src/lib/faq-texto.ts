export const stripTags = (texto: string) => texto.replace(/<\/?(?:a|strong|em|b|i|p|br)\b[^>]*>/gi, '').trim();
