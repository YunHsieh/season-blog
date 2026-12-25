const CODE_FENCE = /^ {0,3}(`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:^ {0,3}\1[`~]*[ \t]*$|$(?![\s\S]))/gm;

export const slugify = (text: string) =>
  text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}_\s-]/gu, "")
    .replace(/\s+/g, "-");

/** Gives every heading its own id, also when two headings have the same text. */
export const createSlugger = () => {
  const used = new Set<string>();
  return (text: string) => {
    const base = slugify(text) || "section";
    let id = base;
    for (let n = 1; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    return id;
  };
};

const plainText = (markdown: string) =>
  markdown
    .replace(/\s+#+\s*$/, "")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[`*~]/g, "")
    .trim();

/** The headings of a note, for the table of contents. */
export const listHeadings = (markdown: string) => {
  const slug = createSlugger();
  return Array.from(
    markdown.replace(CODE_FENCE, "").matchAll(/^ {0,3}(#{1,6})[ \t]+(.+)$/gm),
    ([, marks, raw]) => {
      const text = plainText(raw);
      return { level: marks.length, text, id: slug(text) };
    }
  );
};

interface HastNode {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

const textOf = (node: HastNode): string =>
  node.type === "text" ? (node.value ?? "") : (node.children ?? []).map(textOf).join("");

/** Rehype plugin: sets the ids that listHeadings links to. */
export const rehypeHeadingIds = () => (tree: HastNode) => {
  const slug = createSlugger();
  const visit = (node: HastNode) => {
    if (/^h[1-6]$/.test(node.tagName ?? "")) {
      node.properties = { ...node.properties, id: slug(textOf(node)) };
      return;
    }
    node.children?.forEach(visit);
  };
  visit(tree);
};
