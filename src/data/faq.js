// FAQ content for the landing pages, keyed by route path (matching
// src/seo/routes.js's ROUTES keys). Split out from landingPages.js so this
// text can also feed FAQPage JSON-LD (src/seo/routes.js, imported by both
// the Node build and the browser bundle) without pulling landingPages.js's
// MUI icon imports into that otherwise-tiny, eagerly-loaded module.
//
// Plain data only (q/a/link strings) — no DOM, no React, no icons — so it's
// safe to import from anywhere.
import { WEBSITE_STARTING_PRICE } from "./pricing.js";

export const FAQ = {
  "/webseiten-kaufbeuren": [
    {
      q: "Was kostet eine Unternehmenswebsite?",
      a: `Eine kleine Unternehmenswebsite mit wenigen Seiten beginnt bei ${WEBSITE_STARTING_PRICE}. Der Preis steigt mit der Anzahl der Seiten und mit Sonderfunktionen wie einer Terminbuchung oder einem Online-Shop. Auch eigene Texte und Fotos, die ich erst noch erstellen oder aufbereiten muss, wirken sich auf den Preis aus. Nach einem kurzen Erstgespräch erhalten Sie ein individuelles, nachvollziehbares Angebot. Eine ausführliche Aufschlüsselung finden Sie im`,
      link: {
        to: "/ratgeber/webseite-kosten-kaufbeuren",
        label: "Ratgeber zu Webseiten-Kosten in Kaufbeuren",
      },
    },
    {
      q: "Wie lange dauert die Erstellung?",
      a: "Eine überschaubare Unternehmenswebsite lässt sich häufig innerhalb weniger Wochen umsetzen. Entscheidend ist, wie schnell Inhalte und Feedback vorliegen. Einen realistischen Zeitplan nenne ich Ihnen nach dem Erstgespräch.",
    },
    {
      q: "Kann meine vorhandene Website modernisiert werden?",
      a: "Ja. Eine bestehende Website kann überarbeitet oder neu aufgebaut werden, optisch, inhaltlich und technisch. Im Erstgespräch schauen wir gemeinsam, was sich übernehmen lässt und wo ein Neuaufbau sinnvoller ist.",
    },
    {
      q: "Funktioniert die Website auch auf dem Smartphone?",
      a: "Ja. Jede Website wird für Smartphone, Tablet und Desktop entwickelt und auf den gängigen Bildschirmgrößen geprüft. Gerade bei lokalen Suchanfragen kommen die meisten Besucher vom Handy.",
    },
    {
      q: "Übernimmt Bayar Solutions Wartung und Änderungen?",
      a: "Ja, auf Wunsch. Ob Textänderungen, neue Seiten oder technische Updates, Sie können mich auch nach dem Start weiter beauftragen. Umfang und Konditionen besprechen wir vorab.",
    },
    {
      q: "Können individuelle Funktionen umgesetzt werden?",
      a: "Ja. Neben klassischen Unternehmensseiten entwickle ich Lösungen mit besonderen Funktionen, etwa Anfrage- und Buchungsformulare, geschützte Bereiche oder Anbindungen an andere Systeme. Wenn Ihr Vorhaben eher in Richtung einer eigenen Anwendung geht, finden Sie mehr dazu unter",
      link: { to: "/app-entwicklung-kaufbeuren", label: "individuelle App-Entwicklung" },
    },
    {
      q: "Kann meine Website auch mit KI-Automatisierung kombiniert werden?",
      a: "Ja. Wiederkehrende Abläufe rund um Ihre Website (etwa automatische Antworten auf Anfragen oder die Weiterverarbeitung von Formulardaten) lassen sich mit individuellen Automatisierungen ergänzen. Mehr dazu finden Sie unter",
      link: { to: "/ki-automatisierung", label: "KI-Automatisierung für Unternehmen" },
    },
    {
      q: "Sorgen Sie auch dafür, dass die Website bei Google gefunden wird?",
      a: "Jede Website bekommt eine technische SEO-Basis mit sauberen Seitentiteln, Sitemap und strukturierten Daten. Wenn Sie darüber hinaus gezielt für Suchbegriffe aus Ihrer Region sichtbar werden möchten, finden Sie mehr dazu unter",
      link: { to: "/seo-kaufbeuren", label: "SEO in Kaufbeuren" },
    },
  ],

  "/seo-kaufbeuren": [
    {
      q: "Wie lange dauert es, bis SEO wirkt?",
      a: "Technische Fehler zu beheben wirkt oft innerhalb weniger Wochen, sobald Google die Seiten neu abruft. Bessere Positionen für umkämpfte Begriffe brauchen eher Monate. Eine feste Zusage dazu kann niemand seriös geben.",
    },
    {
      q: "Was kostet SEO?",
      a: "Das hängt davon ab, wie viel zu tun ist. Ein einmaliger Check mit Umsetzung ist etwas anderes als eine laufende Betreuung. Nach einem kurzen Blick in Ihre Daten erhalten Sie ein nachvollziehbares Angebot.",
    },
    {
      q: "Brauche ich dafür eine neue Website?",
      a: "Nicht unbedingt. Viele Verbesserungen lassen sich auf einer bestehenden Seite umsetzen. Wenn die Technik zu alt ist, sage ich Ihnen das offen. Mehr zum Neuaufbau finden Sie unter",
      link: { to: "/webseiten-kaufbeuren", label: "Webdesign in Kaufbeuren" },
    },
    {
      q: "Was ist das Google-Unternehmensprofil?",
      a: "Das ist der kostenlose Eintrag Ihres Betriebs, der bei Google Maps und in der Karte über den Suchergebnissen erscheint. Für Suchen wie \"Friseur Kaufbeuren\" ist er besonders wichtig, weil Google dort zuerst die Karte zeigt.",
    },
    {
      q: "Wie funktionieren die NFC-Bewertungsaufsteller?",
      a: "Der Aufsteller steht an der Kasse oder auf dem Tisch. Kunden halten ihr Smartphone daran und landen direkt auf der Seite, auf der sie Ihren Betrieb bei Google bewerten können. So schreibt man nach einem guten Besuch eher eine Bewertung, weil der Umweg über die Suche wegfällt.",
    },
    {
      q: "Können Sie Platz 1 bei Google garantieren?",
      a: "Nein. Google entscheidet selbst über die Reihenfolge, und wer Ihnen Platz 1 verspricht, sollte Sie eher misstrauisch machen. Ich verbessere die Voraussetzungen und zeige Ihnen anhand Ihrer Search-Console-Daten, was sich tut.",
    },
  ],

  "/app-entwicklung-kaufbeuren": [
    {
      q: "Was kostet eine individuelle App?",
      a: "Das hängt stark von Umfang und Funktionen ab, deshalb gibt es bei mir keine Pauschalpreise. Nach einem Erstgespräch, in dem wir Ihre Anforderungen klären, erhalten Sie ein individuelles und nachvollziehbares Angebot.",
    },
    {
      q: "Wie lange dauert die Entwicklung?",
      a: "Von der Idee bis zur ersten nutzbaren Version vergehen je nach Umfang meist mehrere Wochen bis Monate. Sinnvoll ist ein schrittweises Vorgehen: erst ein schlanker, funktionierender Kern, dann Erweiterungen.",
    },
    {
      q: "Entwickeln Sie für iOS oder Android?",
      a: "Beides: Ich entwickle native Apps für iOS und Android sowie Web-Anwendungen, die auf allen Geräten ohne Store laufen. Welche Plattform für Ihr Vorhaben am sinnvollsten ist, klären wir im Erstgespräch.",
    },
    {
      q: "Muss es überhaupt eine App sein?",
      a: "Nicht immer. Manchmal reicht eine gut gebaute Website oder Web-Anwendung. Ich empfehle das, was Ihr Ziel mit dem geringsten Aufwand erreicht. Falls eine Website der bessere erste Schritt ist, finden Sie dazu mehr unter",
      link: { to: "/webseiten-kaufbeuren", label: "professionelle Unternehmenswebsites" },
    },
    {
      q: "Kann die App mit bestehenden Systemen verbunden werden?",
      a: "Häufig ja, über Schnittstellen (APIs). Ob das möglich ist, hängt davon ab, ob Ihr bestehendes System eine Schnittstelle anbietet. Das prüfen wir am Anfang, damit später keine Überraschungen entstehen.",
    },
    {
      q: "Was passiert nach der Veröffentlichung?",
      a: "Software lebt weiter: Betriebssysteme ändern sich, Anforderungen wachsen. Auf Wunsch übernehme ich Wartung, Fehlerbehebung und neue Funktionen. Umfang und Konditionen besprechen wir vorab.",
    },
    {
      q: "Lässt sich eine App mit KI-Automatisierung verbinden?",
      a: "Ja. Abläufe innerhalb oder rund um eine App (etwa Datenverarbeitung, Benachrichtigungen oder die Anbindung an andere Systeme) lassen sich automatisieren. Mehr dazu finden Sie unter",
      link: { to: "/ki-automatisierung", label: "KI-Automatisierung für Unternehmen" },
    },
  ],

  "/ki-automatisierung": [
    {
      q: "Was kann ich mit KI-Automatisierung in meinem Unternehmen automatisieren?",
      a: "Das hängt von Ihren Abläufen ab. Häufig eignen sich wiederkehrende, regelbasierte Aufgaben wie E-Mail-Bearbeitung, Dokumentenverarbeitung oder Datenübertragung zwischen Systemen. Im Erstgespräch schauen wir uns Ihren konkreten Ablauf an.",
    },
    {
      q: "Was kostet eine KI-Automatisierung?",
      a: "Das hängt stark vom Umfang und von der Komplexität des Ablaufs ab, deshalb gibt es keine Pauschalpreise. Nach einem kurzen Erstgespräch erhalten Sie eine individuelle, nachvollziehbare Einschätzung.",
    },
    {
      q: "Ist meine Automatisierung DSGVO-konform?",
      a: "Datenschutz ist bei der Verarbeitung von Unternehmensdaten ein wichtiger Aspekt, den ich bei der technischen Umsetzung berücksichtige. Eine rechtliche Bewertung Ihrer individuellen Situation kann ich als Softwareentwickler jedoch nicht ersetzen. Im Zweifel empfiehlt sich zusätzlich eine rechtliche Beratung.",
    },
    {
      q: "Lohnt sich KI-Automatisierung auch für kleine Unternehmen?",
      a: "Das kommt auf den konkreten Ablauf an. Auch bei kleineren Unternehmen kann sich eine Automatisierung lohnen, wenn eine Aufgabe häufig und nach einem klaren Muster wiederkehrt. Ob sich der Aufwand lohnt, lässt sich am besten im Erstgespräch einschätzen.",
    },
    {
      q: "Wie lange dauert die Umsetzung einer Automatisierung?",
      a: "Je nach Umfang reicht das von wenigen Tagen für eine einzelne automatisierte Aufgabe bis zu mehreren Wochen für eine komplexere Integration. Einen realistischen Zeitrahmen nenne ich nach der Anforderungsklärung.",
    },
    {
      q: "Können bestehende Systeme eingebunden werden?",
      a: "Häufig ja, sofern Ihr bestehendes System eine Schnittstelle (API) anbietet oder sich Daten strukturiert exportieren lassen. Das prüfe ich zu Beginn, damit später keine Überraschungen entstehen. Wenn dafür eine neue Anwendung oder ein eigenes Backend sinnvoll ist, übernehme ich auch das. Mehr dazu unter",
      link: { to: "/app-entwicklung-kaufbeuren", label: "App- und Softwareentwicklung in Kaufbeuren" },
    },
  ],

  "/ratgeber/webseite-kosten-kaufbeuren": [
    {
      q: `Ist der Preis von ${WEBSITE_STARTING_PRICE} ein Festpreis?`,
      a: "Nein, das ist der Einstiegspreis für eine kleine, einfache Website. Den tatsächlichen Preis für Ihr Projekt nenne ich Ihnen nach einem kurzen Erstgespräch, in dem wir Umfang und Funktionen klären.",
    },
    {
      q: "Kann ich zuerst klein anfangen und später erweitern?",
      a: "Ja. Viele Websites starten schlank und wachsen mit weiteren Seiten oder Funktionen, sobald der Bedarf da ist. Das bespreche ich gerne vorab, damit die technische Grundlage das von Anfang an zulässt.",
    },
    {
      q: "Was ist, wenn ich noch keine Texte oder Fotos habe?",
      a: "Das ist kein Hindernis. Ich kann Texte formulieren und bei der Bildauswahl helfen. Das wirkt sich allerdings auf den Preis aus, weil dafür zusätzlicher Aufwand entsteht.",
    },
    {
      q: "Bekomme ich ein schriftliches Angebot?",
      a: "Ja. Nach dem Erstgespräch erhalten Sie ein nachvollziehbares Angebot, in dem Leistungen und Preis aufgeschlüsselt sind, bevor etwas beauftragt wird.",
    },
  ],
};
