import { useEffect } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

import Section from "../components/Sections.jsx";
import Reveal from "../components/Reveal.jsx";
import { LandingHero, ClosingCta } from "./LandingPage.jsx";
import { FAQ } from "../data/faq.js";
import { WEBSITE_STARTING_PRICE } from "../data/pricing.js";

const WASH = {
  teal: "linear-gradient(180deg, rgba(29,184,170,0.05) 0%, rgba(247,249,249,0) 100%)",
  blue: "linear-gradient(180deg, rgba(59,130,246,0.04) 0%, rgba(139,92,246,0.03) 100%)",
  grey: "linear-gradient(180deg, #F4F7F7 0%, rgba(247,249,249,0) 100%)",
  tealStrong:
    "linear-gradient(180deg, rgba(29,184,170,0.04) 0%, rgba(29,184,170,0.09) 100%)",
};

// Same style as LandingPage.jsx's own (unexported) inlineLinkSx, duplicated
// here rather than exported from that file for one constant.
const inlineLinkSx = {
  color: "primary.textAccessible",
  fontWeight: 700,
  textDecorationColor: "rgba(22,158,146,0.4)",
  textUnderlineOffset: 3,
  "&:hover": { textDecorationColor: "currentColor" },
};

const HERO = {
  overline: "Ratgeber",
  title: "Was kostet eine Webseite für einen Betrieb in Kaufbeuren?",
  lead: `Eine kleine Unternehmenswebsite beginnt bei ${WEBSITE_STARTING_PRICE}. Was den Preis nach oben treibt, was Baukasten, Freelancer und Agentur unterscheidet und mit welchen laufenden Kosten Sie rechnen sollten, lesen Sie hier.`,
  chips: ["Website-Kosten", "Kaufbeuren", "Praxisbeispiele"],
  primaryCta: "Projekt anfragen",
  secondaryCta: "Webdesign in Kaufbeuren",
  secondaryTo: "/webseiten-kaufbeuren",
};

function InlineLink({ to, children }) {
  return (
    <Typography component={RouterLink} to={to} sx={{ ...inlineLinkSx, fontSize: "inherit" }}>
      {children}
    </Typography>
  );
}

function ArticleParagraph({ children }) {
  return (
    <Typography
      color="text.secondary"
      sx={{ fontSize: { xs: 15, md: 16 }, lineHeight: 1.75 }}
    >
      {children}
    </Typography>
  );
}

function ArticleFaq({ items }) {
  return (
    <Stack spacing={3} sx={{ maxWidth: 760 }}>
      {items.map((item) => (
        <Box key={item.q}>
          <Typography sx={{ fontWeight: 700, fontSize: { xs: 15.5, md: 16.5 } }}>
            {item.q}
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 0.75, fontSize: 15, lineHeight: 1.7 }}>
            {item.a}
          </Typography>
        </Box>
      ))}
    </Stack>
  );
}

export default function WebsiteKostenKaufbeuren({ skipEntranceAnimation = false }) {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  return (
    <main>
      <LandingHero
        hero={HERO}
        breadcrumb="Webseiten-Kosten"
        skipEntranceAnimation={skipEntranceAnimation}
      />

      <Section id="rg-meta" sx={{ background: WASH.teal, pb: { xs: 0, md: 0 } }}>
        <Reveal>
          <Typography color="text.secondary" sx={{ fontSize: 14 }}>
            Von Mücahit Bayar · aktualisiert am 2. Dezember 2026
          </Typography>
        </Reveal>

        <Box sx={{ mt: 3 }}>
          <Reveal delay={40}>
            <ArticleParagraph>
              Für eine kleine Unternehmenswebsite mit wenigen Seiten rechne ich ab{" "}
              {WEBSITE_STARTING_PRICE}. Das ist der Einstiegspreis für einen schlanken Auftritt
              mit Startseite, Leistungen und Kontakt. Je nachdem, was Ihre Website zusätzlich
              können soll, liegt der tatsächliche Preis für Ihr Projekt darüber. In diesem
              Beitrag erkläre ich, wovon der Preis abhängt, was Baukasten, Freelancer und Agentur
              unterscheidet, mit welchen laufenden Kosten Sie rechnen sollten, und zeige zwei
              Beispiele aus meiner eigenen Arbeit.
            </ArticleParagraph>
          </Reveal>
          <Reveal delay={80}>
            <ArticleParagraph>
              Die Zahlen dahinter stammen aus meiner eigenen Arbeit für Betriebe in
              Kaufbeuren und im Allgäu, nicht aus einer allgemeinen Preisliste aus dem
              Internet. Je genauer Sie mir Umfang und gewünschte Funktionen beschreiben,
              desto genauer wird auch meine erste Einschätzung für Sie.
            </ArticleParagraph>
          </Reveal>
        </Box>
      </Section>

      <Section
        id="rg-faktoren"
        title="Was den Preis beeinflusst"
        sx={{ background: WASH.blue }}
      >
        <Stack spacing={2.5} sx={{ maxWidth: 760 }}>
          <ArticleParagraph>
            Der Preis für eine Website hängt selten an einer einzelnen Zahl, sondern an
            mehreren Stellschrauben.
          </ArticleParagraph>
          <ArticleParagraph>
            Die Seitenanzahl ist die offensichtlichste: Eine Website mit Startseite,
            Leistungen und Kontakt ist schneller gebaut als ein Auftritt mit zehn
            Unterseiten, eigenem Blog oder mehreren Standorten. Jede zusätzliche Seite
            bedeutet Struktur, Text und Gestaltung, die jemand erstellen muss, auch wenn
            der Rest der Website denselben Aufbau wiederverwendet.
          </ArticleParagraph>
          <ArticleParagraph>
            Stärker schlägt sich zu Buche, was Ihre Website zusätzlich können soll. Eine
            Terminbuchung, ein Online-Shop mit Produktkatalog, ein Kundenlogin oder eine
            Anbindung an eine bestehende Software sind keine Vorlagen, die sich einfach
            einfügen lassen, sondern Funktionen, die ich für Ihren konkreten Ablauf
            entwickeln oder einbinden muss. Je mehr Sonderfunktionen zusammenkommen, desto
            mehr Arbeitszeit steckt darin, unabhängig davon, wie viele Seiten die Website
            insgesamt hat.
          </ArticleParagraph>
          <ArticleParagraph>
            Auch Texte und Fotos wirken sich aus. Wenn Sie eigene, aktuelle Texte und
            Bilder mitbringen, sinkt mein Aufwand, weil ich sie nur noch einbauen und
            abstimmen muss. Fehlen beide, übernehme ich Formulierung und Bildauswahl, was
            zusätzliche Zeit kostet und damit auch den Preis erhöht. Zwischen beiden
            Extremen gibt es auch Mischformen, etwa wenn Sie Rohtexte liefern und ich sie
            für die Website überarbeite.
          </ArticleParagraph>
          <ArticleParagraph>
            Und schließlich die Wartung: Eine Website, die nach dem Start einfach liegen
            bleibt, ist günstiger als eine, die regelmäßig mit neuen Inhalten,
            Sicherheitsupdates oder kleinen Anpassungen gepflegt wird. Ob und in welchem
            Umfang Sie das möchten, legen wir vorab fest, nicht erst nach der
            Veröffentlichung, damit am Ende niemand von unerwarteten Folgekosten überrascht
            wird.
          </ArticleParagraph>
        </Stack>
      </Section>

      <Section
        id="rg-vergleich"
        title="Baukasten, Freelancer oder Agentur: ehrliche Unterschiede"
        sx={{ background: WASH.grey }}
      >
        <Stack spacing={2.5} sx={{ maxWidth: 760 }}>
          <ArticleParagraph>
            Bevor Sie sich für einen Weg entscheiden, lohnt sich ein ehrlicher Blick auf
            die drei gängigen Optionen.
          </ArticleParagraph>
          <ArticleParagraph>
            Ein Baukasten, also eines der bekannten Homepage-Systeme, ist die günstigste
            Option und für eine einfache Visitenkarten-Website oft ausreichend. Sie bauen
            selbst, mit vorgefertigten Vorlagen, meist gegen eine monatliche Gebühr an den
            Anbieter. Die Grenzen zeigen sich bei individuellen Funktionen, bei der
            Ladezeit und sobald Sie etwas brauchen, das die Vorlage nicht vorsieht, etwa
            eine Anbindung an eine bestehende Software.
          </ArticleParagraph>
          <ArticleParagraph>
            Ein Freelancer wie ich übernimmt die Website komplett: Planung, Programmierung,
            Design und, wenn gewünscht, die Betreuung danach. Sie haben einen festen
            Ansprechpartner, der Ihr Projekt kennt, ohne dass Anfragen über mehrere
            Stationen laufen. Das hat auch eine Grenze: Bei sehr großen Projekten mit
            vielen parallelen Baustellen stößt eine einzelne Person irgendwann an zeitliche
            Kapazitäten.
          </ArticleParagraph>
          <ArticleParagraph>
            Eine Agentur bringt mehr Personal und damit mehr Kapazität für große, komplexe
            Projekte mit, meist zu höheren Kosten, weil mehrere Personen beteiligt sind und
            koordiniert werden müssen. Für ein Projekt in der Größenordnung einer lokalen
            Unternehmenswebsite ist das selten nötig.
          </ArticleParagraph>
          <ArticleParagraph>
            Für die meisten Betriebe, mit denen ich arbeite, ist eine individuell
            entwickelte Website durch einen Freelancer der Punkt, an dem Aufwand und
            Nutzen zueinander passen: mehr Möglichkeiten als ein Baukasten, ohne die
            Kosten einer Agentur. Wie ich das konkret umsetze, zeige ich auf meiner Seite
            zu <InlineLink to="/webseiten-kaufbeuren">Webdesign in Kaufbeuren</InlineLink>.
          </ArticleParagraph>
        </Stack>
      </Section>

      <Section id="rg-laufend" title="Laufende Kosten" sx={{ background: WASH.teal }}>
        <Stack spacing={2.5} sx={{ maxWidth: 760 }}>
          <ArticleParagraph>
            Der Preis für die Erstellung ist nicht der einzige, mit dem Sie rechnen sollten.
          </ArticleParagraph>
          <ArticleParagraph>
            Eine eigene Domain, also Ihre Internetadresse, kostet in der Regel einen
            niedrigen zweistelligen Betrag pro Jahr. Hosting, der Platz, auf dem Ihre
            Website technisch läuft, bewegt sich je nach Anbieter in einem ähnlichen
            Rahmen, bei größeren Anwendungen auch darüber.
          </ArticleParagraph>
          <ArticleParagraph>
            Dazu kommt, je nachdem, was Sie vereinbaren, die Wartung: Sicherheitsupdates,
            kleinere Textänderungen oder technische Anpassungen, wenn sich zum Beispiel
            Öffnungszeiten oder Leistungen ändern. Manche Betriebe möchten das laufend
            abgedeckt haben, andere melden sich nur bei Bedarf, etwa einmal im Jahr für ein
            paar Aktualisierungen. Beides ist möglich, der Umfang bestimmt die Kosten.
          </ArticleParagraph>
          <ArticleParagraph>
            Bei einem Baukasten sind Domain, Hosting und ein Teil der Wartung häufig schon
            in der monatlichen Gebühr enthalten, dafür sind Sie an den jeweiligen Anbieter
            gebunden. Bei einer individuell entwickelten Website laufen diese Posten
            getrennt, dafür gehört die Website technisch Ihnen, und Sie sind nicht an einen
            bestimmten Baukasten-Anbieter gebunden.
          </ArticleParagraph>
          <ArticleParagraph>
            Wichtig ist in jedem Fall: Diese laufenden Kosten bestehen unabhängig davon,
            bei wem Sie Ihre Website erstellen lassen. Fragen Sie vorab genau nach, was in
            einem Angebot enthalten ist und was danach separat anfällt.
          </ArticleParagraph>
        </Stack>
      </Section>

      <Section
        id="rg-praxis"
        title="Beispiel aus der Praxis"
        sx={{ background: WASH.blue }}
      >
        <Stack spacing={2.5} sx={{ maxWidth: 760 }}>
          <ArticleParagraph>
            Zwei Beispiele aus meiner eigenen Arbeit zeigen, wie unterschiedlich der Umfang
            einer Website ausfallen kann.
          </ArticleParagraph>
          <ArticleParagraph>
            Für SnackPoint, einen Kiosk in Kaufbeuren mit Hermes PaketShop und
            Lotto-Annahmestelle, habe ich eine Website mit Leistungen, Standort,
            Öffnungszeiten, Kontakt und einer Wunschliste gebaut, über die Kunden Produkte
            vorschlagen können. Ein überschaubarer Umfang, zugeschnitten auf das, was ein
            Kiosk-Betrieb tatsächlich braucht.
          </ArticleParagraph>
          <ArticleParagraph>
            Für CMD Industrielle Reinigung, eine Gebäudereinigung aus Landsberg am Lech, die
            auch in Augsburg und Kaufbeuren im Einsatz ist, ist der Umfang größer:
            Leistungen, eine Galerie, eine Online-Terminanfrage und ein Katalog für
            Reinigungsprodukte mit eigenem Anfrageformular. Mehr Seiten, mehr Funktionen,
            entsprechend mehr Aufwand als bei SnackPoint.
          </ArticleParagraph>
          <ArticleParagraph>
            Beide Websites sind echte, im Einsatz befindliche Auftritte für reale Betriebe,
            keine Entwürfe oder Mockups. Der Unterschied im Umfang, von einer
            überschaubaren Kiosk-Website bis zu einer Website mit eigenem Produktkatalog
            und Terminanfrage, gibt eine erste Orientierung dafür, wo Ihr eigenes Vorhaben
            preislich landen könnte. Beide Projekte, mit weiteren Details, finden Sie auf
            meiner <InlineLink to="/projekte">Projekte-Seite</InlineLink>.
          </ArticleParagraph>
        </Stack>
      </Section>

      <Section id="rg-faq" title="Häufige Fragen" sx={{ background: WASH.grey }}>
        <ArticleFaq items={FAQ["/ratgeber/webseite-kosten-kaufbeuren"]} />
      </Section>

      <Section id="rg-cta" sx={{ background: WASH.tealStrong }}>
        <ClosingCta
          cta={{
            title: "Lassen Sie uns über Ihr Projekt sprechen",
            text: "Schreiben Sie mir kurz, um welchen Betrieb es geht und was Ihre Website können soll. Ich melde mich mit einer ersten, nachvollziehbaren Einschätzung.",
            cross: {
              text: "Sie möchten erst mehr über die Umsetzung wissen?",
              to: "/webseiten-kaufbeuren",
              label: "Zu Webdesign in Kaufbeuren",
            },
          }}
          mailSubject="Anfrage nach Lektüre: Webseite-Kosten"
        />
      </Section>
    </main>
  );
}
