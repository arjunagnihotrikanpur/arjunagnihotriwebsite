type JsonLdProps = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

// Renders one or more JSON-LD blocks as <script> tags.
// Usage: <JsonLd data={organizationSchema()} />
export function JsonLd({ data }: JsonLdProps) {
  const blocks = Array.isArray(data) ? data : [data];

  return (
    <>
      {blocks.map((block, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}
    </>
  );
}
