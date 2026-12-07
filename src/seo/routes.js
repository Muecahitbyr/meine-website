// Single source of truth for per-route SEO data. Imported by
//   - vite-plugins/seoHead.js  → bakes the tags into the static HTML at build
//   - components/RouteSeo.jsx  → keeps them in sync on client-side navigation
// Plain data + pure functions only (no DOM, no React) so Node can import it.

import { FAQ } from "../data/faq.js";

export const ORIGIN = "https://www.bayar-solutions.de";
export const ORG_ID = `${ORIGIN}/#organization`;

// `contentFiles` (repo-relative) are only read by vite-plugins/seoHead.js at
// build time, to compute each route's sitemap <lastmod> from that route's
// actual git history instead of hardcoding or stamping today's date. They
// are plain strings so this stays safe to import from the browser bundle
// (RouteSeo.jsx imports this same module) — no Node APIs in this file.
export const ROUTES = {
  "/": {
    // Title: 51 chars. Brand + "Softwareentwicklung Kaufbeuren" only. The
    // previous title ("Webseiten, Apps & KI in Kaufbeuren") targeted the same
    // terms as the three service pages, and Search Console showed the
    // homepage and /webseiten-kaufbeuren alternating for "webdesigner
    // kaufbeuren" (2026-12 audit). Each service term now has exactly one
    // page that owns it; the homepage owns the brand and the umbrella term.
    title: "Bayar Solutions | Softwareentwicklung in Kaufbeuren",
    // Description: 131 chars (was 151, limit ~160) — room freed up by
    // dropping the generic "individuell, schnell und aus einer Hand" tail
    // (unverifiable speed/quality claim, not needed) made space for the
    // third service without stuffing or exceeding the safe length. Kept in
    // sync with the ProfessionalService JSON-LD description in index.html —
    // see that file's comment.
    description:
      "Bayar Solutions entwickelt Webseiten, Apps und KI-Automatisierungen für Unternehmen und Selbstständige in Kaufbeuren und im Allgäu.",
    // Deliberately *not* Header.jsx/Footer.jsx/Sections.jsx/common.json/
    // routes.js — those are shared with every other route (nav wording,
    // the translation file, this very file's own data), so a change to one
    // of them isn't actually a content change specific to the homepage.
    // Only files exclusively rendered on "/" are listed, so a homepage
    // content edit is what moves this date, not a shared-file edit.
    contentFiles: [
      "src/components/Hero.jsx",
      "src/components/About.jsx",
      "src/components/TechStack.jsx",
      "src/components/Apps.jsx",
      "src/components/Contact.jsx",
      "src/data/projects.js",
    ],
  },
  "/webseiten-kaufbeuren": {
    // "Webdesigner" added (2026-12 audit): the page had impressions for
    // "webdesigner kaufbeuren" but the word appeared nowhere on it.
    title: "Webdesign Kaufbeuren | Webdesigner im Allgäu | Bayar Solutions",
    description:
      "Webdesigner aus Kaufbeuren: Ich baue schnelle, individuelle Webseiten für Betriebe und Selbstständige im Allgäu und betreue sie auch nach dem Start.",
    service: {
      name: "Webdesign in Kaufbeuren",
      serviceType: "Webdesign und Website-Erstellung",
      breadcrumb: "Webdesign Kaufbeuren",
    },
    // No contentFiles: its content (src/data/landingPages.js) and the one
    // that renders it (src/pages/LandingPage.jsx) are both shared with
    // /app-entwicklung-kaufbeuren — the two pages' copy live as sibling
    // keys in the same file. A whole-file git log can't tell which page's
    // half actually changed, so it would stamp both with the same date
    // whenever either one is edited — a systematically inaccurate lastmod,
    // which the sitemap omits for this URL instead (see buildSitemap).
  },
  "/app-entwicklung-kaufbeuren": {
    title: "App entwickeln lassen in Kaufbeuren | Bayar Solutions",
    description:
      "App entwickeln lassen in Kaufbeuren: iOS-, Android- und Web-Apps für Betriebe im Allgäu. Ein Ansprechpartner für Planung, Entwicklung und Veröffentlichung.",
    service: {
      name: "App-Entwicklung für Unternehmen in Kaufbeuren",
      serviceType: "App-Entwicklung",
      breadcrumb: "App-Entwicklung Kaufbeuren",
    },
    // Same reasoning as /webseiten-kaufbeuren above.
  },
  "/ki-automatisierung": {
    // "Allgäu" moved into title and H1 (2026-12 audit): the only query this
    // page showed up for was "ki automatisierung allgäu", at position ~90.
    title: "KI-Automatisierung Allgäu & Kaufbeuren | Bayar Solutions",
    description:
      "KI-Automatisierung für Betriebe im Allgäu: E-Mails, Rechnungen und Daten zwischen Programmen automatisch verarbeiten. Ehrliche Einschätzung aus Kaufbeuren.",
    service: {
      name: "KI-Automatisierung im Allgäu und in Kaufbeuren",
      serviceType: "KI-Automatisierung und Prozessautomatisierung",
      breadcrumb: "KI-Automatisierung Allgäu",
    },
    // Same reasoning as /webseiten-kaufbeuren and /app-entwicklung-kaufbeuren
    // above: content lives in src/data/landingPages.js, shared with both of
    // those pages, so no contentFiles here either.
  },
  "/seo-kaufbeuren": {
    title: "SEO Kaufbeuren | Bei Google gefunden werden | Bayar Solutions",
    description:
      "SEO für Betriebe in Kaufbeuren und im Allgäu: Technik, Texte und Google-Unternehmensprofil so einrichten, dass Kunden aus der Region Sie finden.",
    service: {
      name: "SEO in Kaufbeuren",
      serviceType: "Suchmaschinenoptimierung und lokale SEO",
      breadcrumb: "SEO Kaufbeuren",
    },
    // Same reasoning as the other landing pages: content lives in the shared
    // src/data/landingPages.js, so no contentFiles.
  },
  "/ratgeber/webseite-kosten-kaufbeuren": {
    // Title: 60 chars (was 75, over the ~60 char guideline and at risk of
    // being truncated in search results) — 2026-12 audit.
    title: "Webseite-Kosten für Betriebe in Kaufbeuren | Bayar Solutions",
    description:
      "Was eine Unternehmenswebsite in Kaufbeuren kostet, was den Preis beeinflusst und mit welchen laufenden Kosten Sie rechnen sollten, mit zwei Beispielen aus der Praxis.",
    // Article, not Service: this page answers a question, it doesn't sell a
    // bookable service, so a Service/BreadcrumbList schema would misrepresent
    // it like on /projekte — see buildArticleLd below instead of
    // buildServiceLd. No `service` field here is what renderSeoHead uses to
    // pick that branch.
    article: {
      headline: "Was kostet eine Webseite für einen Betrieb in Kaufbeuren?",
      breadcrumb: "Webseiten-Kosten",
      datePublished: "2026-12-02",
    },
    contentFiles: ["src/pages/WebsiteKostenKaufbeuren.jsx"],
  },
  "/projekte": {
    title: "Projekte & Eigenentwicklungen | Bayar Solutions",
    // Description: 153 chars (was 195, over the ~160 char guideline and
    // getting truncated in search results) — 2026-12 audit.
    description:
      "Eigene Projekte von Bayar Solutions: iOS-Apps und Webanwendungen wie ein 3D-Raumplaner und eine Arbeitszeiterfassung, mit echten Funktionen und Live-Demo.",
    // Deliberately no `service` field: this page showcases own projects, it
    // doesn't sell a bookable service, so a Service/BreadcrumbList schema
    // here would misrepresent it. The shared ProfessionalService block
    // (index.html) still applies to this page like every other one.
    contentFiles: ["src/pages/Projects.jsx", "src/data/projects.js"],
  },
  "/impressum": {
    title: "Impressum | Bayar Solutions",
    description:
      "Impressum und Anbieterkennzeichnung von Bayar Solutions gemäß § 5 DDG.",
    contentFiles: ["src/components/Imprint.jsx"],
  },
  "/datenschutz": {
    title: "Datenschutzerklärung | Bayar Solutions",
    description:
      "Datenschutzerklärung von Bayar Solutions: Informationen zur Verarbeitung personenbezogener Daten beim Besuch dieser Website.",
    contentFiles: ["src/components/Privacy.jsx"],
  },
};

// Routes listed in sitemap.xml. /impressum and /datenschutz were left out
// until 2026-12; Search Console's URL inspection then reported both as
// "URL is unknown to Google" (never crawled). A reachable Impressum is a
// trust signal for a local business, so both are listed now.
export const SITEMAP_ROUTES = [
  "/",
  "/webseiten-kaufbeuren",
  "/app-entwicklung-kaufbeuren",
  "/ki-automatisierung",
  "/seo-kaufbeuren",
  "/ratgeber/webseite-kosten-kaufbeuren",
  "/projekte",
  "/impressum",
  "/datenschutz",
];

export const urlFor = (path) => (path === "/" ? `${ORIGIN}/` : `${ORIGIN}${path}`);

// A FAQ item's answer as one self-contained sentence for JSON-LD: on the
// page itself, an item with `link` trails off into an inline <Link> (e.g.
// "...finden Sie mehr dazu unter" → link text), which reads fine visually
// but would be a dangling sentence fragment as plain schema.org text, so the
// link's label is appended here to complete it.
const faqAnswerText = (item) =>
  item.link ? `${item.a} ${item.link.label}.` : item.a;

// FAQPage schema.org entry for a route's FAQ, built from the same content
// src/data/faq.js feeds to the rendered accordion (src/pages/LandingPage.jsx)
// — one source of truth, so the structured data can never drift out of sync
// with what a visitor (or an AI crawler reading the page itself) actually
// sees. This is the single most direct way to put the site's own answers
// into a form AI assistants can lift verbatim instead of needing to infer
// them from prose.
function buildFaqLd(path) {
  const items = FAQ[path];
  if (!items) return null;
  return {
    "@type": "FAQPage",
    "@id": `${urlFor(path)}#faq`,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faqAnswerText(item),
      },
    })),
  };
}

// Service + breadcrumb data for the landing pages. Only facts that are also
// stated on the page/site — no prices, ratings or reviews.
export function buildServiceLd(path) {
  const { description, service } = ROUTES[path];
  const url = urlFor(path);
  const faqLd = buildFaqLd(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.name,
        serviceType: service.serviceType,
        url,
        description,
        provider: {
          "@type": "ProfessionalService",
          "@id": ORG_ID,
          name: "Bayar Solutions",
          url: `${ORIGIN}/`,
        },
        areaServed: [
          { "@type": "City", name: "Kaufbeuren" },
          { "@type": "AdministrativeArea", name: "Allgäu" },
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Startseite", item: `${ORIGIN}/` },
          { "@type": "ListItem", position: 2, name: service.breadcrumb, item: url },
        ],
      },
      ...(faqLd ? [faqLd] : []),
    ],
  };
}

// Article + breadcrumb data for a guide page like /ratgeber/webseite-kosten-
// kaufbeuren. Mirrors buildServiceLd's shape (a @graph with BreadcrumbList
// and, when the route has one, its FAQPage) but with an Article as the
// main entity instead of a Service, since a guide answers a question
// rather than selling a bookable service.
function buildArticleLd(path) {
  const { description, article } = ROUTES[path];
  const url = urlFor(path);
  const faqLd = buildFaqLd(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: article.headline,
        description,
        url,
        inLanguage: "de-DE",
        datePublished: article.datePublished,
        dateModified: article.dateModified ?? article.datePublished,
        author: { "@type": "Person", name: "Mücahit Bayar" },
        publisher: { "@type": "ProfessionalService", "@id": ORG_ID, name: "Bayar Solutions" },
        mainEntityOfPage: url,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Startseite", item: `${ORIGIN}/` },
          { "@type": "ListItem", position: 2, name: article.breadcrumb, item: url },
        ],
      },
      ...(faqLd ? [faqLd] : []),
    ],
  };
}

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const SEO_START = "<!-- seo:start -->";
export const SEO_END = "<!-- seo:end -->";

/** The route-dependent part of <head>, as an HTML string. */
export function renderSeoHead(path) {
  const { title, description, service, article } = ROUTES[path];
  const url = urlFor(path);
  const lines = [
    SEO_START,
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta name="robots" content="index, follow" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
  ];
  // A route is either a bookable Service or an informational Article, never
  // both — see each route's own comment in ROUTES for why.
  const ld = service ? buildServiceLd(path) : article ? buildArticleLd(path) : null;
  if (ld) {
    // "<" escaped so the JSON can never terminate the script element
    const json = JSON.stringify(ld).replace(/</g, "\\u003c");
    lines.push(`<script type="application/ld+json" data-route-ld>${json}</script>`);
  }
  lines.push(SEO_END);
  return lines.join("\n    ");
}

export const NOT_FOUND = {
  title: "Seite nicht gefunden | Bayar Solutions",
  description:
    "Diese Seite existiert nicht oder wurde verschoben. Zu Webseiten, App-Entwicklung und Kontakt geht es über die Startseite von Bayar Solutions.",
};

/**
 * The 404 page's own <head> block — deliberately not an entry in ROUTES:
 * it has no canonical (there's no one real URL it's a copy of) and is
 * `noindex`, so it never competes with real pages for ranking, unlike the
 * old setup where every unmatched URL served the homepage's own head block
 * marked `index` with a canonical pointing elsewhere (see the SEO analysis
 * this fixes).
 */
export function renderNotFoundHead() {
  const { title, description } = NOT_FOUND;
  const lines = [
    SEO_START,
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta name="robots" content="noindex, follow" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    SEO_END,
  ];
  return lines.join("\n    ");
}
