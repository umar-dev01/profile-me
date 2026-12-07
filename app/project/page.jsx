import Script from "next/script";
import { getLegacyMain } from "../legacy-pages";

const projectTitles = {
  "operations-dashboard": "Operations dashboard",
  "document-assistant": "Document assistant",
  "booking-platform": "Booking platform",
  "component-library": "Component library",
  "content-workflow": "Content workflow tool",
  "marketing-rebuild": "Marketing site rebuild",
};

export async function generateMetadata({ searchParams }) {
  const { id } = await searchParams;
  const title = projectTitles[id];

  return {
    title: title ? `${title} — Full-Stack Developer` : "Project — Full-Stack Developer",
    description: title ? `Project case study: ${title}.` : "Project case study.",
  };
}

export default function ProjectPage() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: getLegacyMain("project") }} />
      <Script src="/project-detail.js" strategy="afterInteractive" />
    </>
  );
}
