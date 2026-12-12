import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";

/**
 * Markdown → HTML for repository content.
 * Raw HTML in Markdown is dropped (remark-rehype without allowDangerousHtml),
 * so contributed content cannot inject scripts or markup.
 */
export async function renderMarkdown(source: string): Promise<string> {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: false })
    .use(rehypeSlug)
    // Allows only safe tags/attributes and http(s)/mailto links; keeps heading ids as-is.
    .use(rehypeSanitize, { ...defaultSchema, clobberPrefix: "" })
    .use(rehypeStringify)
    .process(source);
  return String(file);
}
