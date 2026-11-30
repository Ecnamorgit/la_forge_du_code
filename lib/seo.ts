/**
 * Search engine metadata that is not covered by Next's `metadata` export:
 * structured data (JSON-LD) and the images listed in the sitemap.
 */

import { COURSES_CATALOG } from "./courses-catalog";

export const SITE_NAME = "La Forge du Code";

/** Courses besides the four named in the description (HTML, CSS, JS, React). */
export const OTHER_COURSES_COUNT = COURSES_CATALOG.length - 4;

export const SITE_DESCRIPTION = `Apprends à coder dans un univers spatial où chaque chapitre est une mission. HTML, CSS, JavaScript, React et ${OTHER_COURSES_COUNT} autres cursus.`;

/**
 * Title of the landing page: the name people search for, then the words they
 * type when they do not know it yet. Under 65 characters so Google shows it
 * whole.
 */
export const HOME_TITLE = "La Forge du Code — Apprendre à coder en HTML, CSS, JS et React";

/**
 * Title of a chapter page: the lesson subject first, in sentence case, then
 * the site name. Chapter titles are stored in capitals with manual line
 * breaks for the page header, which Google would show shouted.
 */
export function buildChapterTitle(chapterTitle: string): string {
  return `${buildChapterHeading(chapterTitle)} — ${SITE_NAME}`;
}

/**
 * Lesson subject as shown in the page's `<h1>`: the stored chapter title in
 * sentence case on a single line, so the heading says what the page teaches.
 */
export function buildChapterHeading(chapterTitle: string): string {
  const text = chapterTitle.replace(/\s+/g, " ").trim().toLocaleLowerCase("fr-FR");
  return `${text.charAt(0).toLocaleUpperCase("fr-FR")}${text.slice(1)}`;
}

/**
 * Title of a course map page: "Cours HTML : …" first, because that is how
 * people search, then the site name.
 */
export function buildCourseTitle(title: string, subtitle: string): string {
  return `Cours ${title} : ${subtitle} — ${SITE_NAME}`;
}

/** Crest large enough for search engines (Google wants at least 112 px). */
export const LOGO_IMAGE = { path: "/brand/fleet-crest-352.png", width: 352, height: 352 };

/** Images shown on the landing page, listed in the sitemap. */
export const HOME_IMAGES: readonly string[] = [
  "/brand/fleet-crest.png",
  "/feature-courses-v2.png",
  "/feature-badges-v2.png",
  "/feature-editor-v2.png",
];

/** Base URL of the site, as used by `metadataBase`, the sitemap and robots.txt. */
export function siteUrl(): string {
  return process.env.APP_URL ?? "http://localhost:3000";
}

/** Host without its `www.` prefix: the bare domain and `www` are one site. */
function siteHost(origin: string): string {
  return new URL(origin).host.replace(/^www\./, "");
}

/**
 * Is the request served on the site's own host (the one in APP_URL)?
 *
 * The same deployment also answers on the sandbox subdomain
 * (`bac-a-sable.…`, audit EXE-03) and on its `.vercel.app` address. Pages
 * served there are copies of the site and must stay out of search results.
 * The bare domain and its `www.` form both count as the site's host: one
 * redirects to the other, and the canonical link picks between them. Without
 * APP_URL (local development), or when the origin cannot be read, every
 * host counts.
 */
export function isSiteOrigin(requestOrigin: string, appUrl: string | undefined): boolean {
  if (!appUrl) return true;
  try {
    return siteHost(requestOrigin) === siteHost(appUrl);
  } catch {
    return true;
  }
}

/**
 * WebSite + EducationalOrganization graph for the landing page. The logo and
 * the share image give search results something to show next to the name.
 */
export function buildHomeJsonLd(base: string) {
  const url = (path: string) => new URL(path, base).toString();
  const organizationId = url("/#organization");
  const website = {
    "@type": "WebSite",
    "@id": url("/#website"),
    url: url("/"),
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    inLanguage: "fr-FR",
    publisher: { "@id": organizationId },
  };
  const organization = {
    "@type": "EducationalOrganization",
    "@id": organizationId,
    name: SITE_NAME,
    url: url("/"),
    description: SITE_DESCRIPTION,
    logo: {
      "@type": "ImageObject",
      url: url(LOGO_IMAGE.path),
      width: LOGO_IMAGE.width,
      height: LOGO_IMAGE.height,
      caption: "Blason de la flotte Coalition Nebula, logo de La Forge du Code",
    },
    image: url("/opengraph-image"),
  };
  return { "@context": "https://schema.org", "@graph": [website, organization] as const };
}

/**
 * Course + BreadcrumbList graph for a course map page. The provider points to
 * the organization declared on the landing page.
 */
export function buildCourseJsonLd(
  base: string,
  info: { slug: string; title: string; subtitle: string; description: string },
) {
  const url = (path: string) => new URL(path, base).toString();
  const courseUrl = url(`/learn/${info.slug}`);
  const course = {
    "@type": "Course",
    "@id": `${courseUrl}#course`,
    url: courseUrl,
    name: `Cours ${info.title} : ${info.subtitle}`,
    description: info.description,
    inLanguage: "fr-FR",
    provider: { "@id": url("/#organization") },
  };
  const breadcrumb = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: url("/") },
      { "@type": "ListItem", position: 2, name: `Cours ${info.title}`, item: courseUrl },
    ],
  };
  return { "@context": "https://schema.org", "@graph": [course, breadcrumb] as const };
}

/**
 * JSON for an inline `<script type="application/ld+json">`. `<` is escaped so
 * no value can close the script element.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
