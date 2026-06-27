import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

// Renders markdown content with components styled to match the rest of the
// site (Fraunces for headings, gold accents, sharp-cornered surfaces)
// instead of react-markdown's unstyled defaults.
export function MarkdownContent({ content }: { content: string }) {
  return (
    <div className="prose-content">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h2 className="mt-10 mb-4 font-display text-2xl font-bold text-paper sm:text-3xl">
              {children}
            </h2>
          ),
          h2: ({ children }) => (
            <h2 className="mt-10 mb-4 font-display text-2xl font-bold text-paper sm:text-3xl">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-8 mb-3 font-display text-xl font-bold text-paper">{children}</h3>
          ),
          p: ({ children }) => (
            <p className="mb-5 text-sm leading-relaxed text-paper sm:text-base">{children}</p>
          ),
          ul: ({ children }) => (
            <ul className="mb-5 ml-5 list-disc space-y-2 text-sm leading-relaxed text-paper marker:text-gold sm:text-base">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="mb-5 ml-5 list-decimal space-y-2 text-sm leading-relaxed text-paper marker:text-gold marker:font-medium sm:text-base">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="pl-1.5">{children}</li>,
          a: ({ href, children }) => (
            <a
              href={href}
              className="text-gold underline underline-offset-2 hover:text-gold-bright"
              target={href?.startsWith("http") ? "_blank" : undefined}
              rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              {children}
            </a>
          ),
          strong: ({ children }) => <strong className="font-semibold text-paper">{children}</strong>,
          em: ({ children }) => <em className="italic">{children}</em>,
          blockquote: ({ children }) => (
            <blockquote className="my-6 border-l-2 border-gold pl-5 font-display text-lg italic text-paper">
              {children}
            </blockquote>
          ),
          code: ({ children }) => (
            <code className="border border-line bg-surface px-1.5 py-0.5 font-mono text-xs text-gold">
              {children}
            </code>
          ),
          pre: ({ children }) => (
            <pre className="my-6 overflow-x-auto border border-line bg-surface p-4 font-mono text-xs text-paper">
              {children}
            </pre>
          ),
          hr: () => <hr className="my-10 border-line" />,
          table: ({ children }) => (
            <div className="my-6 overflow-x-auto">
              <table className="w-full border border-line text-left text-sm">{children}</table>
            </div>
          ),
          th: ({ children }) => (
            <th className="mono-label border border-line bg-surface px-3 py-2 text-muted">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border border-line px-3 py-2 text-paper">{children}</td>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
