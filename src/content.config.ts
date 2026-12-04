import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const productoGuia = z.object({
  slug: z.string(),
  nota: z.string(),
});

const seccionGuia = z.object({
  titulo: z.string(),
  subtitulo: z.string().optional(),
  texto: z.string().optional(),
  productos: z.array(productoGuia),
});

const guias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guias' }),
  schema: z.object({
    title: z.string().max(43),
    description: z.string().max(155),
    h1: z.string(),
    publicado: z.coerce.date(),
    actualizado: z.coerce.date(),
    intro: z.string(),
    imagen: z.string(),
    imagenAlt: z.string().max(125),
    secciones: z.array(seccionGuia),
    colecciones: z.array(z.string()).optional(),
    relacionadas: z.array(z.string()).optional(),
  }),
});

/**
 * Textos SEO de las páginas de personaje, marca y tienda.
 * Ruta del fichero: `<tipo>/<slug>.md` (p. ej. `personaje/hello-kitty.md`); el id coincide
 * con la ruta pública sin la barra inicial. Si una página no tiene fichero, usa la plantilla.
 */
const taxonomias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/taxonomias' }),
  schema: z.object({
    /** Sin « | Regalos Kawaii»: lo añade SiteLayout. */
    title: z.string().max(60),
    description: z.string().max(155),
    /** Primer párrafo, encima de la lista de productos. Admite *cursiva* y [enlaces](/ruta). */
    intro: z.string(),
  }),
});

export const collections = { guias, taxonomias };