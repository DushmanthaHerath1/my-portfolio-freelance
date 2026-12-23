import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App.jsx";
import { PROJECTS } from "./data/projects";
import { SITE } from "./data/site";

export const PRERENDER_ROUTES = [
  {
    path: "/",
    title: `${SITE.name} — Software Engineering Undergraduate & Full-Stack / AI Developer`,
    description:
      "Portfolio of Dushmantha Herath, a Software Engineering undergraduate in Colombo, Sri Lanka building full-stack web apps and deterministic AI systems with React 19, FastAPI, LangGraph, and PostgreSQL.",
    image: SITE.ogImage,
    jsonLd: null,
  },
  ...PROJECTS.map((project) => ({
    path: `/projects/${project.slug}`,
    title: `${project.title} — Case Study | ${SITE.name}`,
    description: project.description,
    image: `${SITE.url}${project.coverImage}`,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: project.title,
      description: project.description,
      applicationCategory: project.category,
      operatingSystem: "Web",
      url: `${SITE.url}/projects/${project.slug}`,
      image: `${SITE.url}${project.coverImage}`,
      codeRepository: project.githubUrl,
      author: {
        "@id": `${SITE.url}/#person`,
      },
      keywords: project.stack?.join(", "),
    },
  })),
];

export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
