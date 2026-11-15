const EXT = "webp";

export const projects = [
  {
    id: "mbplaner",
    titleKey: "projects.mbplaner.title",
    descriptionKey: "projects.mbplaner.description",
    tags: ["React", "TypeScript", "Terminbuchung", "SaaS"],
    link: "https://mbplaner.vercel.app",
    aspectRatio: "8 / 5",
    // No screenshots taken yet — shows a live preview instead, same as the
    // client projects in clientProjects.js. mbplaner.vercel.app sends no
    // X-Frame-Options/CSP frame-ancestors restriction (checked via curl), so
    // framing it from here works.
    embedPreview: true,
  },
  {
    id: "rechno",
    titleKey: "projects.rechno.title",
    descriptionKey: "projects.rechno.description",
    noteKey: "projects.rechno.note",
    tags: ["SwiftUI", "Rechnungen", "PDF Export", "Business"],
    storeUrl: "", // TODO: add App Store URL
    screenshots: [
      `/screenshots/Rechno/Rechno1.${EXT}`,
      `/screenshots/Rechno/Rechno2.${EXT}`,
      `/screenshots/Rechno/Rechno3.${EXT}`,
      `/screenshots/Rechno/Rechno4.${EXT}`,
    ],
  },
  {
    id: "tano",
    titleKey: "projects.tano.title",
    descriptionKey: "projects.tano.description",
    noteKey: "projects.tano.note",
    tags: ["SwiftUI", "Mini-Games", "Quiz", "Ranking"],
    storeUrl: "", // TODO: add App Store URL
    screenshots: [
      `/screenshots/Tano/Tano1.${EXT}`,
      `/screenshots/Tano/Tano2.${EXT}`,
      `/screenshots/Tano/Tano3.${EXT}`,
      `/screenshots/Tano/Tano4.${EXT}`,
      `/screenshots/Tano/Tano5.${EXT}`,
    ],
  },
  {
    id: "3draum",
    titleKey: "projects.3draum.title",
    descriptionKey: "projects.3draum.description",
    noteKey: "projects.3draum.note",
    tags: ["React", "TypeScript", "Three.js"],
    link: "https://raumersteller.vercel.app",
    aspectRatio: "8 / 5",
    screenshots: [
      `/screenshots/3DRaum/3DRaum1.${EXT}`,
      `/screenshots/3DRaum/3DRaum2.${EXT}`,
      `/screenshots/3DRaum/3DRaum3.${EXT}`,
    ],
  },
  {
    id: "mbtimer",
    titleKey: "projects.mbtimer.title",
    descriptionKey: "projects.mbtimer.description",
    noteKey: "projects.mbtimer.note",
    tags: ["React", "TypeScript", "Zeiterfassung", "SaaS"],
    link: "https://mbtimer.vercel.app",
    aspectRatio: "8 / 5",
    screenshots: [
      `/screenshots/MBTimer/MBTimer1.${EXT}`,
      `/screenshots/MBTimer/MBTimer2.${EXT}`,
      `/screenshots/MBTimer/MBTimer3.${EXT}`,
    ],
  },
  {
    id: "kardivo",
    titleKey: "projects.kardivo.title",
    descriptionKey: "projects.kardivo.description",
    noteKey: "projects.kardivo.note",
    badge: "Bald verfügbar",
    comingSoon: true,
  },
];

// Homepage shows all own projects, including browser-based web apps like
// 3DRaum and MBTimer. The /app-entwicklung-kaufbeuren landingpage is
// iOS-specific — it must keep showing only the native apps.
const WEB_ONLY_IDS = ["3draum", "mbtimer", "mbplaner", "kardivo"];
export const iosApps = projects.filter((p) => !WEB_ONLY_IDS.includes(p.id));
