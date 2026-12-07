import { readFileSync } from "node:fs";
import path from "node:path";

const pageFiles = {
  index: "index.html",
  about: "about.html",
  projects: "projects.html",
  skills: "skills.html",
  experience: "experience.html",
  contact: "contact.html",
  resume: "resume.html",
  project: "project.html",
};

const routes = {
  index: "/",
  about: "/about",
  projects: "/projects",
  skills: "/skills",
  experience: "/experience",
  contact: "/contact",
  resume: "/resume",
};

export function getLegacyMain(page) {
  const file = pageFiles[page];
  if (!file) {
    throw new Error(`Unknown source page: ${page}`);
  }

  const document = readFileSync(path.join(process.cwd(), file), "utf8");
  const main = document.match(/<main\b[^>]*>[\s\S]*?<\/main>/i);
  if (!main) {
    throw new Error(`The source page "${file}" does not contain a main element.`);
  }

  return main[0]
    .replace(/href="project\.html\?id=/g, 'href="/project?id=')
    .replace(/href="(?:index|about|projects|skills|experience|contact|resume)\.html"/g, (href) => {
      const source = href.slice(6, -1).replace(".html", "");
      return `href="${routes[source]}"`;
    });
}

export function getLegacyMetadata(page) {
  const file = pageFiles[page];
  if (!file) {
    throw new Error(`Unknown source page: ${page}`);
  }

  const document = readFileSync(path.join(process.cwd(), file), "utf8");
  const title = document.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim().replace(/&amp;/g, "&");
  const description = document.match(/<meta name="description" content="([^"]*)"/i)?.[1];

  return {
    title: title || "Full-Stack Developer — Portfolio",
    description: description || "",
  };
}
