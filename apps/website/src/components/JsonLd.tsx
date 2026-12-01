type JsonLdProps =
  | { data: Record<string, unknown>; json?: never }
  /** Pre-serialized, script-safe JSON from `jsonLdGraph`. */
  | { json: string; data?: never };

/** Server-rendered schema.org JSON-LD. `<` is escaped so content can't close the script tag. */
export function JsonLd(props: JsonLdProps) {
  const html = props.json ?? JSON.stringify(props.data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: html }} />;
}
