import { notFound } from "next/navigation";
import { getLegacyMain, getLegacyMetadata } from "../legacy-pages";

const pages = ["about", "projects", "skills", "experience", "contact", "resume"];

export const dynamicParams = false;

export function generateStaticParams() {
  return pages.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  if (!pages.includes(slug)) {
    return {};
  }

  return getLegacyMetadata(slug);
}

export default async function ContentPage({ params }) {
  const { slug } = await params;
  if (!pages.includes(slug)) {
    notFound();
  }

  return <div dangerouslySetInnerHTML={{ __html: getLegacyMain(slug) }} />;
}
