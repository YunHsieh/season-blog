import React, { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import mermaid from 'mermaid';
import { Button } from '@/components/ui/button';
import { Copy, Check, Square, CheckSquare } from 'lucide-react';
import 'katex/dist/katex.min.css';

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content, className = "" }) => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  useEffect(() => {
    // Re-render mermaid diagrams after content changes
    const renderMermaid = async () => {
      try {
        // Find all mermaid elements that haven't been processed yet
        const mermaidElements = document.querySelectorAll('.mermaid:not([data-processed])');

        if (mermaidElements.length > 0) {
          // Clear any previous mermaid rendering errors
          mermaidElements.forEach((element) => {
            element.removeAttribute('data-processed');
          });

          // Use mermaid.run() with proper error handling
          await mermaid.run({
            querySelector: '.mermaid:not([data-processed])'
          });
        }
      } catch (error) {
        console.error('Mermaid rendering error:', error);

        // Fallback: mark elements as processed to prevent infinite retry
        const mermaidElements = document.querySelectorAll('.mermaid:not([data-processed])');
        mermaidElements.forEach((element) => {
          element.setAttribute('data-processed', 'true');
          if (element.textContent) {
            element.innerHTML = `<div style="color: red; padding: 10px; border: 1px solid red;">
              Mermaid diagram failed to render: ${error.message || 'Unknown error'}
              <pre>${element.textContent}</pre>
            </div>`;
          }
        });
      }
    };

    // Use longer delay and check if elements exist
    const timeout = setTimeout(() => {
      const mermaidElements = document.querySelectorAll('.mermaid');
      if (mermaidElements.length > 0) {
        renderMermaid();
      }
    }, 500); // Increased delay

    return () => clearTimeout(timeout);
  }, [content]);


  const copyToClipboard = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const CodeBlock = ({ children, className, ...props }: any) => {
    const match = /language-(\w+)/.exec(className || '');
    const language = match ? match[1] : '';
    const code = String(children).replace(/\n$/, '');
    const codeId = `code-${Math.random().toString(36).substr(2, 9)}`;

    if (language === 'mermaid') {
      return (
        <div className="relative group my-6">
          <div className="bg-muted border rounded-lg p-4">
            <div className="mermaid text-center">{code}</div>
          </div>
          <Button
            size="sm"
            variant="secondary"
            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10"
            onClick={() => copyToClipboard(code, codeId)}
          >
            {copiedCode === codeId ? <Check size={14} /> : <Copy size={14} />}
          </Button>
        </div>
      );
    }

    return (
      <div className="relative group my-4">
        <SyntaxHighlighter
          style={oneDark}
          language={language}
          PreTag="div"
          className="rounded-lg my-0!"
          showLineNumbers={true}
          {...props}
        >
          {code}
        </SyntaxHighlighter>
        <Button
          size="sm"
          variant="secondary"
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10"
          onClick={() => copyToClipboard(code, codeId)}
        >
          {copiedCode === codeId ? <Check size={14} /> : <Copy size={14} />}
        </Button>
      </div>
    );
  };

  const TaskListItem = ({ children, checked, ...props }: any) => {
    return (
      <li className="flex items-start gap-2 list-none" {...props}>
        <span className="mt-1">
          {checked ? (
            <CheckSquare size={16} className="text-primary" />
          ) : (
            <Square size={16} className="text-muted-foreground" />
          )}
        </span>
        <span className={checked ? 'line-through text-muted-foreground' : ''}>
          {children}
        </span>
      </li>
    );
  };

  const components = {
    // Headings with anchor links
    h1: ({ children, ...props }: any) => {
      const text = children?.toString() || '';
      const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
      return (
        <h1 
          id={id} 
          className="text-3xl md:text-4xl font-bold mb-6 mt-8 first:mt-0 text-foreground scroll-mt-20 group"
          {...props}
        >
          <a href={`#${id}`} className="no-underline hover:underline">
            {children}
          </a>
        </h1>
      );
    },
    h2: ({ children, ...props }: any) => {
      const text = children?.toString() || '';
      const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
      return (
        <h2 
          id={id} 
          className="text-2xl md:text-3xl font-bold mb-4 mt-8 text-foreground scroll-mt-20"
          {...props}
        >
          <a href={`#${id}`} className="no-underline hover:underline">
            {children}
          </a>
        </h2>
      );
    },
    h3: ({ children, ...props }: any) => {
      const text = children?.toString() || '';
      const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
      return (
        <h3 
          id={id} 
          className="text-xl md:text-2xl font-semibold mb-3 mt-6 text-foreground scroll-mt-20"
          {...props}
        >
          <a href={`#${id}`} className="no-underline hover:underline">
            {children}
          </a>
        </h3>
      );
    },
    h4: ({ children, ...props }: any) => {
      const text = children?.toString() || '';
      const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
      return (
        <h4 
          id={id} 
          className="text-lg md:text-xl font-semibold mb-2 mt-4 text-foreground scroll-mt-20"
          {...props}
        >
          <a href={`#${id}`} className="no-underline hover:underline">
            {children}
          </a>
        </h4>
      );
    },
    h5: ({ children, ...props }: any) => {
      const text = children?.toString() || '';
      const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
      return (
        <h5 
          id={id} 
          className="text-base md:text-lg font-semibold mb-2 mt-4 text-foreground scroll-mt-20"
          {...props}
        >
          {children}
        </h5>
      );
    },
    h6: ({ children, ...props }: any) => {
      const text = children?.toString() || '';
      const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
      return (
        <h6 
          id={id} 
          className="text-sm md:text-base font-semibold mb-2 mt-4 text-foreground scroll-mt-20"
          {...props}
        >
          {children}
        </h6>
      );
    },

    // Text formatting
    p: ({ children, ...props }: any) => (
      <p className="text-foreground leading-relaxed mb-4 text-sm md:text-base" {...props}>
        {children}
      </p>
    ),
    strong: ({ children, ...props }: any) => (
      <strong className="font-bold text-foreground" {...props}>{children}</strong>
    ),
    em: ({ children, ...props }: any) => (
      <em className="italic text-foreground" {...props}>{children}</em>
    ),
    del: ({ children, ...props }: any) => (
      <del className="line-through text-muted-foreground" {...props}>{children}</del>
    ),
    mark: ({ children, ...props }: any) => (
      <mark className="bg-primary/20 text-foreground px-1 rounded" {...props}>{children}</mark>
    ),
    small: ({ children, ...props }: any) => (
      <small className="text-xs text-muted-foreground" {...props}>{children}</small>
    ),
    sub: ({ children, ...props }: any) => (
      <sub className="text-xs align-sub" {...props}>{children}</sub>
    ),
    sup: ({ children, ...props }: any) => (
      <sup className="text-xs align-super" {...props}>{children}</sup>
    ),

    // Code blocks
    code: CodeBlock,
    pre: ({ children, ...props }: any) => (
      <pre className="overflow-x-auto" {...props}>{children}</pre>
    ),

    // Inline code
    inlineCode: ({ children, ...props }: any) => (
      <code 
        className="text-primary bg-muted px-1.5 py-0.5 rounded text-xs md:text-sm font-mono" 
        {...props}
      >
        {children}
      </code>
    ),

    // Blockquotes
    blockquote: ({ children, ...props }: any) => (
      <blockquote 
        className="border-l-4 border-primary pl-4 py-2 my-4 bg-muted/20 text-muted-foreground italic rounded-r-lg"
        {...props}
      >
        {children}
      </blockquote>
    ),

    // Lists
    ul: ({ children, ...props }: any) => (
      <ul className="list-disc list-inside mb-4 space-y-1 text-foreground" {...props}>
        {children}
      </ul>
    ),
    ol: ({ children, ...props }: any) => (
      <ol className="list-decimal list-inside mb-4 space-y-1 text-foreground" {...props}>
        {children}
      </ol>
    ),
    li: ({ children, checked, ...props }: any) => {
      // Handle task list items
      if (typeof checked === 'boolean') {
        return <TaskListItem checked={checked} {...props}>{children}</TaskListItem>;
      }
      return (
        <li className="text-sm md:text-base text-foreground mb-1" {...props}>
          {children}
        </li>
      );
    },

    // Links
    a: ({ children, href, ...props }: any) => (
      <a 
        href={href}
        className="text-primary underline-offset-4 hover:underline"
        target={href?.startsWith('http') ? '_blank' : undefined}
        rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
        {...props}
      >
        {children}
      </a>
    ),

    // Images
    img: ({ src, alt, title, ...props }: any) => (
      <div className="my-6">
        <img 
          src={src}
          alt={alt}
          title={title}
          className="max-w-full h-auto rounded-lg border shadow-xs"
          loading="lazy"
          {...props}
        />
        {alt && (
          <p className="text-center text-sm text-muted-foreground mt-2 italic">
            {alt}
          </p>
        )}
      </div>
    ),

    // Horizontal rule
    hr: ({ ...props }: any) => (
      <hr className="my-8 border-border" {...props} />
    ),

    // Tables
    table: ({ children, ...props }: any) => (
      <div className="overflow-x-auto my-6">
        <table className="min-w-full border-collapse border border-border rounded-lg" {...props}>
          {children}
        </table>
      </div>
    ),
    thead: ({ children, ...props }: any) => (
      <thead className="bg-muted" {...props}>{children}</thead>
    ),
    tbody: ({ children, ...props }: any) => (
      <tbody {...props}>{children}</tbody>
    ),
    tr: ({ children, ...props }: any) => (
      <tr className="border-b border-border hover:bg-muted/50 transition-colors" {...props}>
        {children}
      </tr>
    ),
    th: ({ children, ...props }: any) => (
      <th className="border border-border px-4 py-3 text-left font-semibold text-foreground bg-muted/50" {...props}>
        {children}
      </th>
    ),
    td: ({ children, ...props }: any) => (
      <td className="border border-border px-4 py-3 text-foreground" {...props}>
        {children}
      </td>
    ),

    // Details and summary (collapsible content)
    details: ({ children, ...props }: any) => (
      <details className="my-4 p-4 border border-border rounded-lg bg-muted/20 group" {...props}>
        {children}
      </details>
    ),
    summary: ({ children, ...props }: any) => (
      <summary 
        className="font-semibold cursor-pointer text-foreground hover:text-primary transition-colors marker:text-primary"
        {...props}
      >
        {children}
      </summary>
    ),

    // Keyboard shortcuts
    kbd: ({ children, ...props }: any) => (
      <kbd 
        className="px-2 py-1 text-xs font-mono bg-muted border border-border rounded shadow-xs"
        {...props}
      >
        {children}
      </kbd>
    ),

    // Abbreviations
    abbr: ({ children, title, ...props }: any) => (
      <abbr 
        title={title}
        className="cursor-help border-b border-dotted border-foreground"
        {...props}
      >
        {children}
      </abbr>
    ),

    // Footnotes (removed duplicate sup component)

    // Dividers/sections
    section: ({ children, ...props }: any) => (
      <section className="my-6" {...props}>{children}</section>
    ),
    article: ({ children, ...props }: any) => (
      <article className="my-6" {...props}>{children}</article>
    ),
    aside: ({ children, ...props }: any) => (
      <aside className="my-4 p-4 bg-muted/30 border-l-4 border-primary rounded-r-lg" {...props}>
        {children}
      </aside>
    ),

    // Math (handled by rehype-katex)
    math: ({ children, ...props }: any) => (
      <span className="math-inline" {...props}>{children}</span>
    ),
    mathDisplay: ({ children, ...props }: any) => (
      <div className="math-display my-4 text-center" {...props}>{children}</div>
    ),
  };

  return (
    <div className={`prose prose-sm md:prose-lg dark:prose-invert max-w-none select-text ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex, rehypeRaw]}
        components={components}
        skipHtml={false}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer;