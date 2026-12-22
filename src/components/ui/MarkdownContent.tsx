import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

// Renders markdown (blog posts) with the site's look: serif headings, saffron
// accents, comfortable reading size.
export function MarkdownContent({ content }: { content: string }) {
  return (
    <div className="prose-content">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h2 className="mt-12 mb-4 font-display text-2xl font-bold leading-snug text-paper sm:text-3xl">{children}</h2>
          ),
          h2: ({ children }) => (
            <h2 className="mt-12 mb-4 font-display text-2xl font-bold leading-snug text-paper sm:text-3xl">{children}</h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-8 mb-3 font-display text-xl font-bold text-paper">{children}</h3>
          ),
          p: ({ children }) => <p className="mb-5 text-[1.05rem] leading-[1.8] text-paper">{children}</p>,
          ul: ({ children }) => (
            <ul className="mb-6 ml-5 list-disc space-y-2 text-[1.05rem] leading-[1.75] text-paper marker:text-gold">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="mb-6 ml-5 list-decimal space-y-2 text-[1.05rem] leading-[1.75] text-paper marker:font-semibold marker:text-gold">{children}</ol>
          ),
          li: ({ children }) => <li className="pl-1.5">{children}</li>,
          a: ({ href, children }) => (
            <a
              href={href}
              className="font-semibold text-gold underline underline-offset-2 hover:text-gold-bright"
              target={href?.startsWith("http") ? "_blank" : undefined}
              rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              {children}
            </a>
          ),
          strong: ({ children }) => <strong className="font-semibold text-paper">{children}</strong>,
          em: ({ children }) => <em className="italic">{children}</em>,
          blockquote: ({ children }) => (
            <blockquote className="my-6 border-l-4 border-marigold pl-5 font-display text-lg italic text-paper">{children}</blockquote>
          ),
          code: ({ children }) => (
            <code className="rounded bg-surface-alt px-1.5 py-0.5 font-mono text-sm text-gold">{children}</code>
          ),
          pre: ({ children }) => (
            <pre className="my-6 overflow-x-auto rounded-xl border border-line bg-surface p-4 font-mono text-sm text-paper">{children}</pre>
          ),
          hr: () => <hr className="my-10 border-line" />,
          table: ({ children }) => (
            <div className="my-6 overflow-x-auto rounded-xl border border-line">
              <table className="w-full min-w-[480px] text-left text-sm">{children}</table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border-b border-line bg-surface-alt px-4 py-3 text-xs font-bold uppercase tracking-wide text-muted">{children}</th>
          ),
          td: ({ children }) => <td className="border-b border-line px-4 py-3 text-paper">{children}</td>,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
