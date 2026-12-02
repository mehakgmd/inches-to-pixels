import { notFound } from "next/navigation";

/** Any address that matches no page shows the 404 page (../not-found.tsx) in the visitor's language. */
export default function MissingPage() {
  notFound();
}
