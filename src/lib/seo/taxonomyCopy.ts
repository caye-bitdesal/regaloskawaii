import { getEntry, render } from 'astro:content';

export type TaxonomyKind = 'personaje' | 'marca' | 'tienda';

export type TaxonomyCopy = {
  title: string;
  description: string;
  /** HTML del primer párrafo (cursivas y enlaces). */
  introHtml: string;
  /** Resto del texto, ya renderizado. */
  Content: Awaited<ReturnType<typeof render>>['Content'];
};

function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Markdown en línea mínimo para la intro: `*cursiva*` y `[texto](/ruta)`. */
export function inlineMarkdown(text: string): string {
  return escapeHtml(text)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

/** Texto propio de `/<kind>/<slug>`, o `undefined` si la página usa la plantilla. */
export async function getTaxonomyCopy(kind: TaxonomyKind, slug: string): Promise<TaxonomyCopy | undefined> {
  const entry = await getEntry('taxonomias', `${kind}/${slug}`);
  if (!entry) return undefined;
  const { Content } = await render(entry);
  return {
    title: entry.data.title,
    description: entry.data.description,
    introHtml: inlineMarkdown(entry.data.intro),
    Content,
  };
}
