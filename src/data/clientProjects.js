// Client website projects, shown both on the homepage (tagged "Kundenprojekt"
// so they're not mistaken for the own-app entries in src/data/projects.js)
// and in detail on /projekte. Plain data only, same style as projects.js:
// facts are drawn directly from each live site, not invented.
export const clientProjects = [
  {
    id: "snackpoint",
    title: "SnackPoint Kaufbeuren",
    description:
      "Website für einen Kiosk in Kaufbeuren mit Hermes PaketShop und Lotto-Annahmestelle: Leistungen, Standort, Öffnungszeiten, Kontakt und eine Wunschliste für Produktwünsche.",
    badge: "Kundenprojekt",
    link: "https://snackpointkf.de",
    icon: "/websites/snackpoint-logo.webp",
    // Shows a static browser-chrome + logo panel (WebsitePreviewPanel)
    // rather than a live iframe of the real site — a cross-origin iframe
    // can't be styled or cropped from here, so any cookie-consent banner
    // the embedded site shows would render as-is, cramped, inside it.
    websitePreview: true,
  },
];
