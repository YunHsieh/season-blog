import { memo, useEffect, useId, useState } from "react";
import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { useTheme } from "next-themes";
import ReactMarkdown from "react-markdown";
import type { Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeRaw from "rehype-raw";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";
import { rehypeHeadingIds } from "@/lib/headings";
import { cn } from "@/lib/utils";
import "katex/dist/katex.min.css";

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

const CopyButton = ({ text }: { text: string }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeout = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timeout);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <Button
      size="sm"
      variant="secondary"
      aria-label={copied ? "Copied" : "Copy code"}
      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity z-10"
      onClick={copy}
    >
      {copied ? <Check size={14} /> : <Copy size={14} />}
    </Button>
  );
};

// Mermaid is large, so it is only loaded for notes that have a diagram.
// Plain `mermaid` 13 no longer has the hand-drawn look, math and click actions; this package does.
const loadMermaid = (theme: "dark" | "default") =>
  import("@mermaid-js/mermaid-max").then(({ default: mermaid }) => {
    mermaid.initialize({
      startOnLoad: false,
      theme,
      securityLevel: "loose",
      handDrawn: true,
    });
    return mermaid;
  });

const MermaidDiagram = ({ code }: { code: string }) => {
  const id = `mermaid-${useId().replace(/\W/g, "")}`;
  const theme = useTheme().resolvedTheme === "dark" ? "dark" : "default";
  const [result, setResult] = useState<{ svg?: string; error?: string }>({});

  useEffect(() => {
    let cancelled = false;
    loadMermaid(theme)
      .then((mermaid) => mermaid.render(id, code))
      .then(({ svg }) => !cancelled && setResult({ svg }))
      .catch((error) => {
        console.error("Mermaid rendering error:", error);
        // Mermaid leaves its own error drawing at the end of the page.
        document.getElementById(`d${id}`)?.remove();
        if (!cancelled) setResult({ error: error?.message || "Unknown error" });
      });
    return () => {
      cancelled = true;
    };
  }, [id, code, theme]);

  return (
    <div className="relative group my-6">
      <div className="bg-muted border rounded-lg p-4">
        {result.svg ? (
          <div
            className="mermaid text-center"
            dangerouslySetInnerHTML={{ __html: result.svg }}
          />
        ) : (
          <div className="mermaid text-center">
            {result.error && (
              <p className="text-red-500">
                Mermaid diagram failed to render: {result.error}
              </p>
            )}
            <pre className="whitespace-pre-wrap">{code}</pre>
          </div>
        )}
      </div>
      <CopyButton text={code} />
    </div>
  );
};

const CodeBlock = ({ code, language }: { code: string; language: string }) => (
  <div className="relative group my-4">
    <SyntaxHighlighter
      style={oneDark}
      language={language}
      PreTag="div"
      className="rounded-lg my-0!"
      showLineNumbers
    >
      {code}
    </SyntaxHighlighter>
    <CopyButton text={code} />
  </div>
);

interface HastElement {
  type: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastElement[];
}

const textOf = (node?: HastElement): string =>
  node?.value ?? (node?.children ?? []).map(textOf).join("");

/** An element with fixed classes. `node` is the parsed Markdown, not a DOM attribute. */
const styled = (Tag: ElementType, classes: string) => {
  const Styled = ({
    node: _node,
    className,
    ...props
  }: HTMLAttributes<HTMLElement> & { node?: unknown }) => (
    <Tag className={cn(classes, className)} {...props} />
  );
  return Styled;
};

const heading = (Tag: ElementType, classes: string) => {
  const Heading = ({
    node: _node,
    id,
    children,
    ...props
  }: {
    node?: unknown;
    id?: string;
    children?: ReactNode;
  }) => (
    <Tag id={id} className={cn(classes, "text-foreground scroll-mt-20")} {...props}>
      <a href={`#${id}`} className="no-underline hover:underline">
        {children}
      </a>
    </Tag>
  );
  return Heading;
};

// These live outside the component: new functions on every render would make
// React rebuild the whole note each time.
const components = {
  h1: heading("h1", "text-3xl md:text-4xl font-bold mb-6 mt-8 first:mt-0"),
  h2: heading("h2", "text-2xl md:text-3xl font-bold mb-4 mt-8"),
  h3: heading("h3", "text-xl md:text-2xl font-semibold mb-3 mt-6"),
  h4: heading("h4", "text-lg md:text-xl font-semibold mb-2 mt-4"),
  h5: styled("h5", "text-base md:text-lg font-semibold mb-2 mt-4 text-foreground scroll-mt-20"),
  h6: styled("h6", "text-sm md:text-base font-semibold mb-2 mt-4 text-foreground scroll-mt-20"),

  p: styled("p", "text-foreground leading-relaxed mb-4 text-sm md:text-base"),
  strong: styled("strong", "font-bold text-foreground"),
  em: styled("em", "italic text-foreground"),
  del: styled("del", "line-through text-muted-foreground"),
  mark: styled("mark", "bg-primary/20 text-foreground px-1 rounded"),
  small: styled("small", "text-xs text-muted-foreground"),
  sub: styled("sub", "text-xs align-sub"),
  sup: styled("sup", "text-xs align-super"),

  // Code inside a line. Blocks are handled by `pre`.
  code: styled("code", "text-primary bg-muted px-1.5 py-0.5 rounded text-xs md:text-sm font-mono"),
  pre: ({ node, children }) => {
    const code = node?.children[0] as HastElement | undefined;
    if (!code?.properties) return <pre className="overflow-x-auto">{children}</pre>;
    const text = textOf(code).replace(/\n$/, "");
    const language = /language-([\w+#-]+)/.exec(String(code.properties.className ?? ""))?.[1] ?? "";
    return language === "mermaid" ? (
      <MermaidDiagram code={text} />
    ) : (
      <CodeBlock code={text} language={language} />
    );
  },

  blockquote: styled(
    "blockquote",
    "border-l-4 border-primary pl-4 py-2 my-4 bg-muted/20 text-muted-foreground italic rounded-r-lg"
  ),
  ul: styled("ul", "list-disc list-inside mb-4 space-y-1 text-foreground"),
  ol: styled("ol", "list-decimal list-inside mb-4 space-y-1 text-foreground"),
  li: ({ node: _node, className, ...props }) => (
    <li
      className={cn(
        "text-sm md:text-base text-foreground mb-1",
        className?.includes("task-list-item") && "list-none",
        className
      )}
      {...props}
    />
  ),

  a: ({ node: _node, href, ...props }) => (
    <a
      href={href}
      className="text-primary underline-offset-4 hover:underline"
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      {...props}
    />
  ),
  // Markdown puts images inside a paragraph, where only inline elements may go.
  img: ({ node: _node, alt, ...props }) => (
    <span className="block my-6">
      <img
        alt={alt ?? ""}
        className="max-w-full h-auto rounded-lg border shadow-xs"
        loading="lazy"
        {...props}
      />
      {alt && (
        <span className="block text-center text-sm text-muted-foreground mt-2 italic">
          {alt}
        </span>
      )}
    </span>
  ),
  hr: styled("hr", "my-8 border-border"),

  table: ({ node: _node, ...props }) => (
    <div className="overflow-x-auto my-6">
      <table className="min-w-full border-collapse border border-border rounded-lg" {...props} />
    </div>
  ),
  thead: styled("thead", "bg-muted"),
  tr: styled("tr", "border-b border-border hover:bg-muted/50 transition-colors"),
  th: styled(
    "th",
    "border border-border px-4 py-3 text-left font-semibold text-foreground bg-muted/50"
  ),
  td: styled("td", "border border-border px-4 py-3 text-foreground"),

  details: styled("details", "my-4 p-4 border border-border rounded-lg bg-muted/20 group"),
  summary: styled(
    "summary",
    "font-semibold cursor-pointer text-foreground hover:text-primary transition-colors marker:text-primary"
  ),
  kbd: styled("kbd", "px-2 py-1 text-xs font-mono bg-muted border border-border rounded shadow-xs"),
  abbr: styled("abbr", "cursor-help border-b border-dotted border-foreground"),
  section: styled("section", "my-6"),
  article: styled("article", "my-6"),
  aside: styled("aside", "my-4 p-4 bg-muted/30 border-l-4 border-primary rounded-r-lg"),
} as Components;

const MarkdownRenderer = ({ content, className = "" }: MarkdownRendererProps) => (
  <div
    className={`prose prose-sm md:prose-lg dark:prose-invert max-w-none select-text ${className}`}
  >
    <ReactMarkdown
      remarkPlugins={[remarkGfm, remarkMath]}
      rehypePlugins={[rehypeHeadingIds, rehypeKatex, rehypeRaw]}
      components={components}
    >
      {content}
    </ReactMarkdown>
  </div>
);

export default memo(MarkdownRenderer);
