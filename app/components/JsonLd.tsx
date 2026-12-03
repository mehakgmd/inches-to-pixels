import { serializeJsonLd } from "../lib/seo";

/** schema.org structured data as a <script type="application/ld+json"> tag. */
export default function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
