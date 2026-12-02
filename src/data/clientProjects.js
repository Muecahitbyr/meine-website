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
    aspectRatio: "8 / 5",
    // Real screenshot of the live site (not a live iframe — a cross-origin
    // iframe can't be styled or cropped from here, so any cookie-consent
    // banner the embedded site shows would render as-is, cramped, inside
    // it). websitePreview just groups it into the wider "Websites" row on
    // the homepage, see Apps.jsx.
    websitePreview: true,
    screenshots: ["/screenshots/SnackPoint/SnackPoint1.webp"],
  },
  {
    id: "cmd",
    title: "CMD Industrielle Reinigung",
    // Facts from the live site and its repo (Muecahitbyr/cmd): services,
    // gallery, BookingModal (Terminanfrage), shop/ (product catalogue with
    // InquiryForm, no checkout), location Landsberg am Lech, service area
    // Augsburg / Landsberg / Kaufbeuren per its meta description.
    description:
      "Website für eine Gebäudereinigung aus Landsberg am Lech, im Einsatz auch in Augsburg und Kaufbeuren: Leistungen, Galerie, Online-Terminanfrage und ein Katalog für Reinigungsprodukte mit Anfrageformular.",
    badge: "Kundenprojekt",
    link: "https://cmd-industriell.de",
    icon: "/websites/cmd-logo.webp",
    aspectRatio: "8 / 5",
    websitePreview: true,
    screenshots: ["/screenshots/CMD/CMD1.webp"],
  },
];
