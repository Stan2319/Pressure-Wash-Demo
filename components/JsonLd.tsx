/**
 * Renders a JSON-LD structured data script tag.
 * Server component - no 'use client' needed.
 * Usage: <JsonLd schema={mySchemaObject} />
 *
 * Security: Unicode-escapes <, >, and & so the HTML parser can never
 * interpret embedded strings as tags (e.g. a rogue </script> in a
 * schema value cannot break out of the script block). JSON parsers
 * inside the browser decode \u003c etc. back to their original
 * characters, so the structured data remains valid.
 */
function safeJsonLd(data: object): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
}

export default function JsonLd({ schema }: { schema: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
    />
  );
}
