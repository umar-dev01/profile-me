import { getLegacyMain } from "./legacy-pages";

export default function HomePage() {
  return <div dangerouslySetInnerHTML={{ __html: getLegacyMain("index") }} />;
}
