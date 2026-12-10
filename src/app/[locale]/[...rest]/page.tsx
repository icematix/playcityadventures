import { notFound } from "next/navigation";

// Unknown paths inside a language get the localized 404 page.
export default function CatchAll() {
  notFound();
}
