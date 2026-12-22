import { useEffect } from "react";
import { SITE } from "../data/site";

function setMetaTag(selector, attrName, attrValue, content) {
  if (!content) return;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href) {
  if (!href) return;
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

export function useDocumentMeta({
  title,
  description,
  path = "/",
  image,
  noIndex = false,
  jsonLd = null,
}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${SITE.name}`
      : `${SITE.name} — Software Engineering Undergraduate & Full-Stack / AI Developer`;

    const canonicalUrl = `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
    const resolvedImage = image
      ? image.startsWith("http")
        ? image
        : `${SITE.url}${image}`
      : SITE.ogImage;

    document.title = fullTitle;
    setCanonical(canonicalUrl);

    setMetaTag(
      'meta[name="robots"]',
      "name",
      "robots",
      noIndex ? "noindex, nofollow" : "index, follow",
    );

    if (description) {
      setMetaTag(
        'meta[name="description"]',
        "name",
        "description",
        description,
      );
      setMetaTag(
        'meta[property="og:description"]',
        "property",
        "og:description",
        description,
      );
      setMetaTag(
        'meta[name="twitter:description"]',
        "name",
        "twitter:description",
        description,
      );
    }

    setMetaTag('meta[property="og:title"]', "property", "og:title", fullTitle);
    setMetaTag('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    setMetaTag(
      'meta[property="og:image"]',
      "property",
      "og:image",
      resolvedImage,
    );
    setMetaTag(
      'meta[name="twitter:title"]',
      "name",
      "twitter:title",
      fullTitle,
    );
    setMetaTag(
      'meta[name="twitter:image"]',
      "name",
      "twitter:image",
      resolvedImage,
    );

    // Per-route JSON-LD (e.g., SoftwareApplication schema on Case Study pages)
    const scriptId = "route-json-ld";
    const existing = document.getElementById(scriptId);

    if (jsonLd) {
      const script = existing || document.createElement("script");
      script.id = scriptId;
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(jsonLd);
      if (!existing) document.head.appendChild(script);
    } else if (existing) {
      existing.remove();
    }

    return () => {
      const routeScript = document.getElementById(scriptId);
      if (routeScript) routeScript.remove();
    };
  }, [title, description, path, image, noIndex, jsonLd]);
}
