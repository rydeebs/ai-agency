interface JsonLdProps {
  data: Record<string, unknown>;
}

/** Server-rendered schema.org JSON-LD. `<` is escaped so content can't close the script tag. */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
