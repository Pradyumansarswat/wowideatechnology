import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  SITE_URL,
  SITE_NAME,
  DEFAULT_TITLE,
  DEFAULT_DESCRIPTION,
  OG_IMAGE,
} from "../config/site";

function setTag(selector, create, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(create);
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
}

/**
 * Per-route SEO. Updates the existing <head> tags in place (no duplicates).
 * Usage: <Seo title="About Us" description="…" jsonLd={{…}} />
 */
export default function Seo({
  title,
  description = DEFAULT_DESCRIPTION,
  image = OG_IMAGE,
  type = "website",
  noindex = false,
  jsonLd,
}) {
  const { pathname } = useLocation();
  const url = `${SITE_URL}${pathname === "/" ? "/" : pathname.replace(/\/$/, "")}`;
  const fullTitle = title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE;
  const ld = jsonLd ? JSON.stringify(jsonLd) : "";

  useEffect(() => {
    document.title = fullTitle;
    setTag('meta[name="description"]', "meta", { name: "description", content: description });
    setTag('meta[name="robots"]', "meta", {
      name: "robots",
      content: noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large",
    });
    setTag('link[rel="canonical"]', "link", { rel: "canonical", href: url });
    const og = {
      "og:title": fullTitle,
      "og:description": description,
      "og:url": url,
      "og:type": type,
      "og:image": image,
    };
    Object.entries(og).forEach(([property, content]) =>
      setTag(`meta[property="${property}"]`, "meta", { property, content })
    );
    const tw = {
      "twitter:title": fullTitle,
      "twitter:description": description,
      "twitter:image": image,
    };
    Object.entries(tw).forEach(([name, content]) =>
      setTag(`meta[name="${name}"]`, "meta", { name, content })
    );
  }, [fullTitle, description, url, image, type, noindex]);

  useEffect(() => {
    if (!ld) return;
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-seo", "route");
    script.text = ld;
    document.head.appendChild(script);
    return () => script.remove();
  }, [ld]);

  return null;
}

export const breadcrumbLd = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: `${SITE_URL}${it.path}`,
  })),
});
