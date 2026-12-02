import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import MarkEmailReadRoundedIcon from "@mui/icons-material/MarkEmailReadRounded";
import WebRoundedIcon from "@mui/icons-material/WebRounded";
import DevicesRoundedIcon from "@mui/icons-material/DevicesRounded";
import SpeedRoundedIcon from "@mui/icons-material/SpeedRounded";
import DashboardCustomizeRoundedIcon from "@mui/icons-material/DashboardCustomizeRounded";
import ContactMailRoundedIcon from "@mui/icons-material/ContactMailRounded";
import TravelExploreRoundedIcon from "@mui/icons-material/TravelExploreRounded";
import BuildCircleRoundedIcon from "@mui/icons-material/BuildCircleRounded";
import ExtensionRoundedIcon from "@mui/icons-material/ExtensionRounded";
import HandymanRoundedIcon from "@mui/icons-material/HandymanRounded";
import CarRepairRoundedIcon from "@mui/icons-material/CarRepairRounded";
import RestaurantRoundedIcon from "@mui/icons-material/RestaurantRounded";
import DirectionsCarRoundedIcon from "@mui/icons-material/DirectionsCarRounded";
import BusinessCenterRoundedIcon from "@mui/icons-material/BusinessCenterRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import SettingsSuggestRoundedIcon from "@mui/icons-material/SettingsSuggestRounded";
import SmartphoneRoundedIcon from "@mui/icons-material/SmartphoneRounded";
import LightbulbRoundedIcon from "@mui/icons-material/LightbulbRounded";
import PhoneIphoneRoundedIcon from "@mui/icons-material/PhoneIphoneRounded";
import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import BusinessRoundedIcon from "@mui/icons-material/BusinessRounded";
import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";
import EventAvailableRoundedIcon from "@mui/icons-material/EventAvailableRounded";
import HubRoundedIcon from "@mui/icons-material/HubRounded";
import UpdateRoundedIcon from "@mui/icons-material/UpdateRounded";
import AppleIcon from "@mui/icons-material/Apple";
import AndroidRoundedIcon from "@mui/icons-material/AndroidRounded";
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";
import SyncAltRoundedIcon from "@mui/icons-material/SyncAltRounded";
import SmartToyRoundedIcon from "@mui/icons-material/SmartToyRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import AccountTreeRoundedIcon from "@mui/icons-material/AccountTreeRounded";
import StorageRoundedIcon from "@mui/icons-material/StorageRounded";
import PlaceRoundedIcon from "@mui/icons-material/PlaceRounded";
import QueryStatsRoundedIcon from "@mui/icons-material/QueryStatsRounded";
import TitleRoundedIcon from "@mui/icons-material/TitleRounded";
import ArticleRoundedIcon from "@mui/icons-material/ArticleRounded";
import DataObjectRoundedIcon from "@mui/icons-material/DataObjectRounded";
import StorefrontRoundedIcon from "@mui/icons-material/StorefrontRounded";
import NfcRoundedIcon from "@mui/icons-material/NfcRounded";

import { FAQ } from "./faq.js";
import { WEBSITE_STARTING_PRICE } from "./pricing.js";

// Kept in sync with the address shown on the Contact section / Impressum.
export const CONTACT_EMAIL = "bayar-solutions@outlook.de";

/**
 * Copy and structure for the local landing pages. The pages deliberately
 * differ in angle and section mix (the web page has "audience", the app page
 * has "platforms", the AI page has neither) so they don't read as templated
 * doorway pages. Document title, description and schema.org data live in
 * src/seo/routes.js.
 */
export const LANDING_PAGES = {
  web: {
    breadcrumb: "Webseiten Kaufbeuren",
    mailSubject: "Anfrage Unternehmenswebsite",
    hero: {
      overline: "Webseiten",
      title: "Webdesign in Kaufbeuren: Webseiten für Unternehmen im Allgäu",
      lead: "Sie suchen einen Webdesigner in Kaufbeuren, der Ihre Website selbst baut und danach erreichbar bleibt? Ich bin Mücahit Bayar und entwickle mit Bayar Solutions Webseiten für Betriebe und Selbstständige in Kaufbeuren und im Allgäu. Sie haben einen Ansprechpartner für Planung, Webdesign, Technik und Betreuung. Jede Seite ist individuell programmiert, lädt schnell und funktioniert auf dem Handy genauso gut wie am Rechner.",
      chips: [
        `Ab ${WEBSITE_STARTING_PRICE}`,
        "Individuell entwickelt",
        "Für Smartphone & Desktop",
        "Schnelle Ladezeiten",
        "Technische SEO-Basis",
      ],
      primaryCta: "Projekt anfragen",
      secondaryCta: "Projekte ansehen",
    },
    why: {
      title: "Warum eine professionelle Website für lokale Unternehmen wichtig ist",
      subtitle:
        "Für viele Betriebe entscheidet sich schon vor dem ersten Anruf, ob ein Kunde sich meldet.",
      items: [
        {
          Icon: SearchRoundedIcon,
          title: "Gefunden werden",
          text: "Wer in Kaufbeuren einen Handwerker, eine Werkstatt oder einen Dienstleister sucht, greift zuerst zum Smartphone. Eine Website mit klaren Angaben zu Leistungen, Region und Kontakt sorgt dafür, dass Sie in diesem Moment auffindbar sind.",
        },
        {
          Icon: VerifiedRoundedIcon,
          title: "Vertrauen aufbauen",
          text: "Ein aufgeräumter, moderner Auftritt zeigt, dass Ihr Betrieb sorgfältig arbeitet. Veraltete oder unübersichtliche Seiten können dagegen Interessenten abschrecken, bevor sie Sie überhaupt kennenlernen.",
        },
        {
          Icon: MarkEmailReadRoundedIcon,
          title: "Anfragen erleichtern",
          text: "Ob Anruf, E-Mail oder Kontaktformular: Besucher sollen ohne Umwege den Weg zu Ihnen finden, unterwegs am Smartphone genauso wie am Schreibtisch.",
        },
      ],
    },
    offer: {
      title: "Was ich für Ihre Website umsetze",
      subtitle:
        "Von der einfachen Firmenseite bis zur Website mit besonderen Funktionen.",
      items: [
        {
          Icon: WebRoundedIcon,
          title: "Individuelle Unternehmenswebseiten",
          text: "Kein Baukasten-Look: Aufbau, Design und Inhalte richten sich nach Ihrem Betrieb und Ihren Kunden.",
        },
        {
          Icon: DevicesRoundedIcon,
          title: "Responsive Darstellung",
          text: "Ihre Seite passt sich Smartphone, Tablet und Desktop an und wird auf den gängigen Bildschirmgrößen geprüft.",
        },
        {
          Icon: SpeedRoundedIcon,
          title: "Schnelle Ladezeiten",
          text: "Schlanker Code und optimierte Bilder, damit Besucher nicht auf Ihre Seite warten müssen.",
        },
        {
          Icon: DashboardCustomizeRoundedIcon,
          title: "Moderne Benutzeroberfläche",
          text: "Klare Struktur, gut lesbare Typografie und eine Bedienung, die ohne Erklärung funktioniert.",
        },
        {
          Icon: ContactMailRoundedIcon,
          title: "Kontaktformulare",
          text: "Anfragen erreichen Sie direkt, mit genau den Feldern, die Sie für eine Rückmeldung brauchen.",
        },
        {
          Icon: TravelExploreRoundedIcon,
          title: "Technische SEO-Basis",
          text: "Saubere Seitenstruktur, Meta-Angaben, Sitemap und strukturierte Daten als Grundlage für die Auffindbarkeit bei Google.",
        },
        {
          Icon: BuildCircleRoundedIcon,
          title: "Wartung und Erweiterungen",
          text: "Auf Wunsch auch nach dem Start: Inhalte ändern, neue Seiten ergänzen, Technik aktuell halten.",
        },
        {
          Icon: ExtensionRoundedIcon,
          title: "Individuelle Funktionen",
          text: "Anfrage- oder Buchungsstrecken, geschützte Bereiche oder Anbindungen an bestehende Systeme, wenn eine Standardlösung nicht reicht.",
        },
      ],
    },
    audience: {
      title: "Für welche Unternehmen",
      subtitle:
        "Beispiele für Bereiche, in denen eine gute lokale Website besonders viel bewirkt, keine Kundenliste.",
      items: [
        {
          Icon: HandymanRoundedIcon,
          title: "Handwerksbetriebe",
          text: "Leistungen, Einsatzgebiet und Anfrage auf einen Blick.",
        },
        {
          Icon: CarRepairRoundedIcon,
          title: "Werkstätten",
          text: "Leistungsumfang, Erreichbarkeit und Terminanfrage klar dargestellt.",
        },
        {
          Icon: RestaurantRoundedIcon,
          title: "Gastronomie",
          text: "Speisekarte, Standort und Reservierung übersichtlich auf dem Smartphone.",
        },
        {
          Icon: DirectionsCarRoundedIcon,
          title: "Fahrschulen",
          text: "Angebot, Ablauf und Anmeldung verständlich strukturiert.",
        },
        {
          Icon: BusinessCenterRoundedIcon,
          title: "Dienstleister",
          text: "Das eigene Angebot verständlich erklären und Vertrauen aufbauen.",
        },
        {
          Icon: PersonRoundedIcon,
          title: "Selbstständige & Mittelstand",
          text: "Ein Auftritt, der zur Größe und zum Anspruch Ihres Unternehmens passt.",
        },
      ],
    },
    process: {
      title: "So läuft ein Website-Projekt ab",
      subtitle: "Überschaubar und transparent: Sie wissen jederzeit, wo wir stehen.",
      steps: [
        {
          title: "Erstgespräch",
          text: "Wir klären Ziele, Zielgruppe und was Ihre Website leisten soll.",
        },
        {
          title: "Planung",
          text: "Seitenstruktur, Inhalte und Funktionen werden festgelegt, bevor Code entsteht.",
        },
        {
          title: "Design und Entwicklung",
          text: "Ich setze Ihre Website um, im Look Ihres Unternehmens und technisch sauber.",
        },
        {
          title: "Abstimmung",
          text: "Sie prüfen den Stand, geben Feedback, und ich arbeite es ein.",
        },
        {
          title: "Veröffentlichung",
          text: "Die Website geht online, inklusive technischer SEO-Basis.",
        },
        {
          title: "Betreuung",
          text: "Auf Wunsch kümmere ich mich um Änderungen, Updates und Erweiterungen.",
        },
      ],
    },
    local: {
      title: "Kaufbeuren & Allgäu",
      paragraphs: [
        "Bayar Solutions arbeitet für Unternehmen und Selbstständige aus Kaufbeuren und dem Allgäu. Wer lokal Kunden gewinnen will, wird meist konkret gesucht: nach einem Betrieb in der Nähe, mit klaren Angaben zu Leistungen und Erreichbarkeit.",
        "Genau darauf richte ich Struktur und Inhalte Ihrer Website aus: mit eindeutigem Bezug zu Ihrer Region, verständlichen Leistungsbeschreibungen und einem Kontaktweg, der auf jedem Gerät funktioniert.",
        "Ich arbeite von Kaufbeuren aus für Betriebe in der Stadt und im Ostallgäu, zum Beispiel in Marktoberdorf, Buchloe, Mauerstetten oder Pforzen. Das meiste läuft per E-Mail und Telefon. Wenn Sie lieber am Tisch sprechen, komme ich für ein Treffen vorbei.",
      ],
      cardTitle: "Einzugsgebiet",
      cardPoints: [
        "Kaufbeuren",
        "Ostallgäu: Marktoberdorf, Buchloe, Mauerstetten, Pforzen",
        "Ganzes Allgäu und auf Wunsch darüber hinaus",
      ],
    },
    references: {
      title: "Referenzen aus der Region",
      text: "Für den Snack Point in Kaufbeuren, einen Kiosk mit Hermes PaketShop und Lotto-Annahme, habe ich die Webseite snackpointkf.de gebaut, mit Öffnungszeiten, Anfahrt und einer Wunschliste für Produkte. Für CMD Industrielle Reinigung, eine Gebäudereinigung aus Landsberg am Lech mit Einsätzen bis Kaufbeuren, entstand cmd-industriell.de mit Online-Terminanfrage und Produktkatalog.",
      link: "Alle Projekte ansehen",
      linkTo: "/projekte",
      showApps: false,
      showClients: true,
    },
    faq: {
      title: "Häufige Fragen zur Website-Erstellung",
      items: FAQ["/webseiten-kaufbeuren"],
    },
    cta: {
      title: "Lassen Sie uns über Ihre Website sprechen",
      text: "Schildern Sie mir kurz Ihr Vorhaben. Ein paar Sätze per E-Mail genügen. Ich melde mich zeitnah mit einer ersten Einschätzung.",
      cross: {
        text: "Sie brauchen mehr als eine Website?",
        to: "/app-entwicklung-kaufbeuren",
        label: "Zur App-Entwicklung in Kaufbeuren",
      },
    },
  },

  app: {
    breadcrumb: "App-Entwicklung Kaufbeuren",
    mailSubject: "Anfrage App-Entwicklung",
    hero: {
      overline: "Apps",
      title: "App-Entwicklung für Unternehmen in Kaufbeuren",
      lead: "Eine eigene App kann Abläufe vereinfachen, Kunden enger an Ihr Unternehmen binden oder ein neues Angebot erst möglich machen. Ich entwickle individuelle Apps und Anwendungen für Unternehmen und Selbstständige in Kaufbeuren und im Allgäu, von der ersten Idee bis zur Veröffentlichung.",
      chips: [
        "Native Apps für iOS & Android",
        "Web-Anwendungen",
        "Backend & Schnittstellen",
        "Wartung & Weiterentwicklung",
      ],
      primaryCta: "App-Idee besprechen",
      secondaryCta: "Projekte ansehen",
    },
    why: {
      title: "Wann sich eine eigene App lohnt",
      subtitle:
        "Nicht jedes Unternehmen braucht eine App, aber in diesen Situationen ist sie oft die beste Lösung.",
      items: [
        {
          Icon: SettingsSuggestRoundedIcon,
          title: "Abläufe digitalisieren",
          text: "Aufträge, Rechnungen, Termine oder interne Prozesse, die bisher über Zettel, Excel oder Chatverläufe laufen, lassen sich in einer Anwendung bündeln.",
        },
        {
          Icon: SmartphoneRoundedIcon,
          title: "Kunden direkt erreichen",
          text: "Eine App bringt Ihr Angebot aufs Smartphone Ihrer Kunden, für Buchungen, Bestellungen, Statusinformationen oder ein Kundenkonto.",
        },
        {
          Icon: LightbulbRoundedIcon,
          title: "Eine Idee umsetzen",
          text: "Aus einem Produktkonzept oder Geschäftsmodell wird eine nutzbare Anwendung, Schritt für Schritt und mit einem ersten lauffähigen Stand, an dem sich die Idee prüfen lässt.",
        },
      ],
    },
    offer: {
      title: "Was ich entwickle",
      subtitle:
        "Individuelle Software statt Standardlösungen, die nur halb passen.",
      items: [
        {
          Icon: PhoneIphoneRoundedIcon,
          title: "Individuelle Apps",
          text: "Mobile Anwendungen, die genau zu Ihrem Anwendungsfall und Ihren Abläufen passen.",
        },
        {
          Icon: BusinessRoundedIcon,
          title: "Interne Unternehmenslösungen",
          text: "Werkzeuge für Team und Verwaltung: Aufträge, Listen, Auswertungen und Freigaben an einem Ort.",
        },
        {
          Icon: AdminPanelSettingsRoundedIcon,
          title: "Kundenportale",
          text: "Geschützte Bereiche, in denen Kunden Informationen, Dokumente oder Vorgänge einsehen können.",
        },
        {
          Icon: EventAvailableRoundedIcon,
          title: "Buchungs- und Terminlösungen",
          text: "Termine, Reservierungen oder Anfragen digital entgegennehmen und übersichtlich verwalten.",
        },
        {
          Icon: ExtensionRoundedIcon,
          title: "Individuelle Business-Funktionen",
          text: "Berechnungen, Exporte oder Abläufe, die genau Ihre Arbeitsweise abbilden.",
        },
        {
          Icon: HubRoundedIcon,
          title: "Backend und Schnittstellen",
          text: "Daten sauber speichern und (wo eine Schnittstelle verfügbar ist) mit Ihren bestehenden Systemen verbinden.",
        },
        {
          Icon: LanguageRoundedIcon,
          title: "Web-Anwendungen",
          text: "Browserbasierte Software, die ohne Installation auf jedem Gerät läuft.",
        },
        {
          Icon: UpdateRoundedIcon,
          title: "Wartung und Weiterentwicklung",
          text: "Updates, Fehlerbehebung und neue Funktionen nach dem Start. Die App bleibt nutzbar und wächst mit.",
        },
      ],
    },
    platforms: {
      title: "iOS, Android oder Web?",
      subtitle:
        "Die passende Plattform hängt von Ihrer Zielgruppe ab. Ich sage Ihnen ehrlich, was ich empfehle.",
      items: [
        {
          Icon: AppleIcon,
          title: "iOS-App",
          text: "Native Entwicklung mit SwiftUI und Veröffentlichung im App Store, so wie bei den Apps in meinen eigenen Projekten.",
        },
        {
          Icon: AndroidRoundedIcon,
          title: "Android-App",
          text: "Native Android-Entwicklung für Ihre Zielgruppe auf Android-Geräten, inklusive Veröffentlichung im Google Play Store.",
        },
        {
          Icon: LanguageRoundedIcon,
          title: "Web-Anwendung",
          text: "Läuft im Browser auf iPhone, Android und Desktop, ganz ohne Store. Oft die richtige Wahl für interne Tools und Kundenportale.",
        },
      ],
    },
    process: {
      title: "Von der Idee zur fertigen Anwendung",
      subtitle: "Ein klarer Ablauf, mit einem lauffähigen Stand, bevor es ins Detail geht.",
      steps: [
        {
          title: "Idee und Anforderungen",
          text: "Wir klären, welches Problem gelöst werden soll, wer die App nutzt und was sie können muss.",
        },
        {
          title: "Konzept und Entwurf",
          text: "Screens, Abläufe und Datenflüsse werden skizziert, bevor Code entsteht.",
        },
        {
          title: "Entwicklung",
          text: "Ich setze die App in überschaubaren Schritten um, sodass Sie früh etwas ausprobieren können.",
        },
        {
          title: "Test und Feedback",
          text: "Wir testen gemeinsam, sammeln Rückmeldungen und schärfen nach.",
        },
        {
          title: "Veröffentlichung",
          text: "Ich begleite die Veröffentlichung, im App Store oder als Web-Anwendung.",
        },
        {
          title: "Betrieb und Ausbau",
          text: "Wartung, Updates und neue Funktionen nach Bedarf.",
        },
      ],
    },
    local: {
      title: "Kaufbeuren & Allgäu",
      paragraphs: [
        "Bayar Solutions arbeitet für Unternehmen und Selbstständige aus Kaufbeuren und dem Allgäu. Bei einem Softwareprojekt zählt vor allem, dass Anforderungen direkt und ohne Umwege ankommen.",
        "Als Einzelunternehmen sprechen Sie mit der Person, die Ihre App später auch entwickelt. Das hält Abstimmungen kurz und Entscheidungen nachvollziehbar.",
        "Ein erster Kontakt per E-Mail genügt. Auf Wunsch stimmen wir uns auch persönlich ab.",
      ],
      cardTitle: "Direkter Draht",
      cardPoints: [
        "Ansprechpartner von Anfang bis Ende: eine Person",
        "Kurze Abstimmungswege",
        "Region Kaufbeuren und Allgäu",
      ],
    },
    references: {
      title: "Eigene Projekte",
      subtitle: "Eine eigene App-Entwicklung aus meinem Portfolio, kein Kundenprojekt.",
      link: "Alle Projekte ansehen",
      showApps: true,
    },
    faq: {
      title: "Häufige Fragen zur App-Entwicklung",
      items: FAQ["/app-entwicklung-kaufbeuren"],
    },
    cta: {
      title: "Erzählen Sie mir von Ihrer App-Idee",
      text: "Ein kurzer Überblick per E-Mail genügt: Was soll die App können, und für wen ist sie gedacht? Ich melde mich zeitnah mit einer ersten Einschätzung.",
      cross: {
        text: "Brauchen Sie zunächst eine Unternehmenswebsite?",
        to: "/webseiten-kaufbeuren",
        label: "Zu den Webseiten in Kaufbeuren",
      },
    },
  },

  ai: {
    breadcrumb: "KI-Automatisierung Kaufbeuren",
    mailSubject: "Anfrage KI-Automatisierung",
    hero: {
      overline: "KI-Automatisierung",
      title: "KI-Automatisierung für Unternehmen im Allgäu und in Kaufbeuren",
      lead: "In vielen Betrieben im Allgäu geht Zeit für Aufgaben drauf, die immer gleich ablaufen: E-Mails sortieren oder Rechnungsdaten von Hand ins nächste Programm tippen. Ich setze für Unternehmen in Kaufbeuren und im ganzen Allgäu KI-Automatisierungen um, die solche Abläufe übernehmen. Vorher sage ich Ihnen ehrlich, ob sich das bei Ihnen lohnt oder ob eine einfachere Lösung reicht.",
      chips: [
        "KI-Automatisierung",
        "Workflow-Automatisierung",
        "Prozessautomatisierung",
        "Allgäu & Kaufbeuren",
      ],
      primaryCta: "Projekt anfragen",
      secondaryCta: "Projekte ansehen",
    },
    why: {
      title: "Anwendungsfälle für KI-Automatisierung",
      subtitle:
        "Mögliche Lösungen für wiederkehrende Aufgaben in Unternehmen, je nach Ausgangslage individuell umsetzbar.",
      items: [
        {
          Icon: MarkEmailReadRoundedIcon,
          title: "E-Mail- und Verwaltungsabläufe",
          text: "Wiederkehrende E-Mail-Antworten, Terminbestätigungen oder interne Verwaltungsschritte lassen sich automatisieren, statt sie manuell zu wiederholen.",
        },
        {
          Icon: DescriptionRoundedIcon,
          title: "Dokumentenverarbeitung & Datenextraktion",
          text: "Rechnungen, Formulare oder PDFs können automatisiert ausgelesen und strukturiert weiterverarbeitet werden.",
        },
        {
          Icon: SyncAltRoundedIcon,
          title: "Datenübertragung zwischen Systemen",
          text: "Daten zwischen Software-Systemen wie CRM, Warenwirtschaft oder Buchhaltung automatisch abgleichen, statt sie manuell zu übertragen.",
        },
        {
          Icon: SmartToyRoundedIcon,
          title: "KI-Assistenten für interne Abläufe",
          text: "Ein KI-Assistent kann interne Anfragen beantworten, Informationen zusammenfassen oder bei wiederkehrenden Aufgaben unterstützen.",
        },
        {
          Icon: SettingsSuggestRoundedIcon,
          title: "Individuelle Prozessautomatisierung",
          text: "Wenn Standardtools nicht passen, entwickle ich eine individuelle Automatisierung für Ihren konkreten Geschäftsprozess.",
        },
      ],
    },
    offer: {
      title: "Leistungen rund um KI-Automatisierung",
      subtitle: "Von der ersten Idee bis zur laufenden Automatisierung.",
      items: [
        {
          Icon: AutoAwesomeRoundedIcon,
          title: "Individuelle KI-Integration",
          text: "Einbindung von KI-Funktionen in bestehende Abläufe oder neue Anwendungen, abgestimmt auf Ihren Anwendungsfall.",
        },
        {
          Icon: AccountTreeRoundedIcon,
          title: "Workflow-Automatisierung",
          text: "Mehrstufige Abläufe, die bisher manuell koordiniert werden, als automatisierten Workflow abbilden.",
        },
        {
          Icon: StorageRoundedIcon,
          title: "Backend-Entwicklung",
          text: "Eine zuverlässige technische Grundlage, auf der Automatisierungen stabil und nachvollziehbar laufen.",
        },
        {
          Icon: HubRoundedIcon,
          title: "Schnittstellen",
          text: "Anbindung an bestehende Software über APIs, damit Daten nicht doppelt gepflegt werden müssen.",
        },
      ],
    },
    process: {
      title: "So läuft ein Automatisierungsprojekt ab",
      subtitle: "Transparent und in nachvollziehbaren Schritten.",
      steps: [
        {
          title: "Anforderungen verstehen",
          text: "Wir klären, welcher Ablauf automatisiert werden soll, welche Systeme beteiligt sind und wo aktuell Zeit verloren geht.",
        },
        {
          title: "Lösung planen",
          text: "Ich entwerfe einen passenden technischen Ansatz, realistisch eingeschätzt, was sich automatisieren lässt und was nicht.",
        },
        {
          title: "Entwicklung",
          text: "Die Automatisierung oder KI-Integration entsteht in überschaubaren Schritten, damit früh etwas Funktionierendes sichtbar ist.",
        },
        {
          title: "Testen",
          text: "Vor dem Einsatz wird die Lösung geprüft, damit sie im echten Betrieb zuverlässig funktioniert.",
        },
        {
          title: "Einführung",
          text: "Die Automatisierung geht in Betrieb. Auf Wunsch übernehme ich danach auch Anpassungen und Weiterentwicklung.",
        },
      ],
    },
    local: {
      title: "Kaufbeuren & Allgäu",
      paragraphs: [
        "Bayar Solutions arbeitet als Einzelunternehmen für Unternehmen und Selbstständige aus Kaufbeuren und dem Allgäu. Gerade bei der Automatisierung interner Abläufe hilft es, wenn Anforderungen direkt und ohne Umwege besprochen werden können.",
        "Ich schaue mir Ihren konkreten Ablauf an und schätze ehrlich ein, ob und wie er sich sinnvoll automatisieren lässt, auch wenn das Ergebnis manchmal ist, dass eine einfachere Lösung ausreicht.",
        "Ein erster Kontakt per E-Mail genügt. Auf Wunsch stimmen wir uns auch persönlich ab.",
      ],
      cardTitle: "Direkter Draht",
      cardPoints: [
        "Ansprechpartner von Anfang bis Ende: eine Person",
        "Ehrliche Einschätzung, was automatisierbar ist",
        "Region Kaufbeuren und Allgäu",
      ],
    },
    references: {
      title: "Eigene Projekte",
      text: "Meine bisherigen Projekte zeigen, wie ich Software konzipiere, Daten strukturiere und komplexe Abläufe technisch sauber umsetze, von einer Rechnungs-App mit automatisierten PDF-Exporten bis zum browserbasierten 3D-Raumplaner mit Kollisionserkennung. Einen Überblick mit Screenshots finden Sie auf der Startseite.",
      link: "Alle Projekte ansehen",
      showApps: false,
    },
    faq: {
      title: "Häufige Fragen zur KI-Automatisierung",
      items: FAQ["/ki-automatisierung"],
    },
    cta: {
      title: "Lassen Sie uns über Ihre Automatisierung sprechen",
      text: "Beschreiben Sie mir kurz Ihren wiederkehrenden Ablauf. Ein paar Sätze per E-Mail genügen. Ich melde mich zeitnah mit einer ehrlichen Einschätzung, ob und wie sich eine Automatisierung lohnt.",
      cross: {
        text: "Benötigen Sie dafür auch eine neue App oder individuelle Software?",
        to: "/app-entwicklung-kaufbeuren",
        label: "Zur App- und Softwareentwicklung in Kaufbeuren",
      },
    },
  },

  seo: {
    breadcrumb: "SEO Kaufbeuren",
    mailSubject: "Anfrage SEO",
    hero: {
      overline: "SEO",
      title: "SEO in Kaufbeuren: bei Google gefunden werden",
      lead: "Wer in Kaufbeuren einen Handwerker, ein Café oder eine Fahrschule sucht, schaut zuerst bei Google. Ich sorge dafür, dass Ihr Betrieb dort auftaucht: mit einer technisch sauberen Website, Texten, die zu den Suchbegriffen Ihrer Kunden passen, und einem gepflegten Google-Unternehmensprofil. Platz 1 verspreche ich nicht, dafür eine ehrliche Einschätzung, was bei Ihnen machbar ist.",
      chips: [
        "Technische SEO",
        "Lokale Suche",
        "Google-Unternehmensprofil",
        "Mehr Google-Bewertungen",
      ],
      primaryCta: "SEO-Check anfragen",
      secondaryCta: "Projekte ansehen",
    },
    why: {
      title: "Warum lokale Sichtbarkeit zählt",
      subtitle:
        "Bei Suchen aus der Region entscheidet sich auf der ersten Ergebnisseite, wer angerufen wird.",
      items: [
        {
          Icon: PlaceRoundedIcon,
          title: "Die Karte steht oben",
          text: "Bei Suchen wie \"Friseur Kaufbeuren\" zeigt Google zuerst eine Karte mit wenigen Betrieben. Wer dort auftaucht, wird oft als Erstes angerufen. Dafür zählen ein vollständiges Unternehmensprofil und echte Bewertungen.",
        },
        {
          Icon: SearchRoundedIcon,
          title: "Die richtigen Begriffe",
          text: "Kunden suchen selten nach Ihrem Firmennamen, sondern nach dem, was sie brauchen. Stehen diese Begriffe nicht auf Ihrer Website, kann Google Sie dafür kaum anzeigen.",
        },
        {
          Icon: SpeedRoundedIcon,
          title: "Technik als Grundlage",
          text: "Langsame Seiten, fehlende Titel oder Unterseiten, die Google gar nicht kennt, kosten Sichtbarkeit, bevor es um Inhalte überhaupt geht.",
        },
      ],
    },
    offer: {
      title: "Was ich für Ihre Sichtbarkeit umsetze",
      subtitle: "Je nach Ausgangslage einzelne Bausteine oder alles zusammen.",
      items: [
        {
          Icon: QueryStatsRoundedIcon,
          title: "SEO-Check mit echten Daten",
          text: "Mit Ihrer Google Search Console sehe ich, welche Seiten bei Google sind, wo Fehler auftreten und wofür Sie heute schon gefunden werden.",
        },
        {
          Icon: TitleRoundedIcon,
          title: "Seitentitel und Beschreibungen",
          text: "Titel, Überschriften und Beschreibungen, die zu den Suchbegriffen Ihrer Kunden passen und in den Ergebnissen zum Klicken einladen.",
        },
        {
          Icon: ArticleRoundedIcon,
          title: "Texte für Leistungsseiten",
          text: "Jede wichtige Leistung bekommt eine eigene Seite mit Bezug zu Ihrer Region, statt alles auf der Startseite zu sammeln.",
        },
        {
          Icon: DevicesRoundedIcon,
          title: "Ladezeit und Handy-Ansicht",
          text: "Bilder, Code und Hosting so einrichten, dass Ihre Seite auch unterwegs am Smartphone schnell lädt.",
        },
        {
          Icon: DataObjectRoundedIcon,
          title: "Strukturierte Daten",
          text: "Angaben zu Ihrem Betrieb, Ihren Leistungen und Ihrem Einzugsgebiet in einer Form, die Suchmaschinen direkt auslesen können.",
        },
        {
          Icon: StorefrontRoundedIcon,
          title: "Google-Unternehmensprofil",
          text: "Profil anlegen oder überarbeiten: Kategorie, Leistungen, Öffnungszeiten, Fotos und Einzugsgebiet.",
        },
        {
          Icon: NfcRoundedIcon,
          title: "NFC-Bewertungsaufsteller",
          text: "Ein Aufsteller für Theke oder Tisch: Kunden halten ihr Handy daran und landen direkt bei Ihrem Google-Bewertungsformular.",
        },
        {
          Icon: UpdateRoundedIcon,
          title: "Auswertung nach einigen Wochen",
          text: "Wir schauen gemeinsam in die Zahlen: Was hat sich bewegt, was nicht, und was als Nächstes dran ist.",
        },
      ],
    },
    process: {
      title: "So läuft die Zusammenarbeit",
      subtitle: "Erst die Daten, dann die Änderungen, die am meisten bringen.",
      steps: [
        {
          title: "Bestandsaufnahme",
          text: "Sie geben mir Zugriff auf die Search Console, oder wir richten sie gemeinsam ein. Ich sehe mir an, wofür Sie heute gefunden werden.",
        },
        {
          title: "Plan",
          text: "Sie bekommen eine kurze Liste mit den Änderungen, die am meisten bringen, sortiert nach Aufwand.",
        },
        {
          title: "Umsetzung",
          text: "Ich setze die Änderungen um, auf Ihrer bestehenden Website oder bei einem Neuaufbau.",
        },
        {
          title: "Unternehmensprofil",
          text: "Profil, Kategorien und der Weg zu neuen Bewertungen werden eingerichtet.",
        },
        {
          title: "Kontrolle",
          text: "Nach vier bis sechs Wochen prüfen wir, was sich in den Zahlen getan hat.",
        },
      ],
    },
    local: {
      title: "Kaufbeuren & Allgäu",
      paragraphs: [
        "Bei lokaler SEO geht es darum, bei Suchen aus Ihrer Umgebung aufzutauchen: in Kaufbeuren, Marktoberdorf, Buchloe oder im ganzen Ostallgäu. Ich arbeite selbst von Kaufbeuren aus und betreue Betriebe aus der Region.",
        "Ein erster Kontakt per E-Mail genügt. Auf Wunsch stimmen wir uns auch persönlich ab.",
      ],
      cardTitle: "Direkter Draht",
      cardPoints: [
        "Ein Ansprechpartner für Website und SEO",
        "Keine Versprechen zu Platz 1",
        "Region Kaufbeuren und Allgäu",
      ],
    },
    references: {
      title: "Referenzen aus der Region",
      text: "Zwei Beispiele aus der Region: die Webseite für den Snack Point in Kaufbeuren, einen Kiosk mit Hermes PaketShop und Lotto-Annahme, und die Webseite für CMD Industrielle Reinigung aus Landsberg am Lech. Leistungen, Einzugsgebiet und Kontakt stehen dort so, dass Kunden aus der Umgebung sie schnell finden.",
      link: "Alle Projekte ansehen",
      linkTo: "/projekte",
      showApps: false,
      showClients: true,
    },
    faq: {
      title: "Häufige Fragen zu SEO",
      items: FAQ["/seo-kaufbeuren"],
    },
    cta: {
      title: "Lassen Sie uns schauen, wo Sie stehen",
      text: "Schreiben Sie mir kurz, um welchen Betrieb es geht und wofür Sie bei Google gefunden werden möchten. Ich melde mich zeitnah mit einer ersten Einschätzung.",
      cross: {
        text: "Sie brauchen zuerst eine neue Website?",
        to: "/webseiten-kaufbeuren",
        label: "Zu Webdesign in Kaufbeuren",
      },
    },
  },
};
