// Config for the multi-step "Anfrage" form in Contact.jsx, consumed by the
// generic, reusable src/components/MultiStepForm.jsx engine. Kept as plain
// data (same convention as landingPages.js/faq.js) so this one object is
// the single source of truth for the question flow — change the wording or
// add/remove a tile here, not in the form engine itself.
//
// Step shapes understood by MultiStepForm:
//   { id, type: "tiles", question, multiple?, options: [
//       { value, label, Icon?, exclusive?, followUp?: { id, label, placeholder, type } }
//     ] }
//   { id, type: "fields", question, dependsOn, fieldsByAnswer: { <answer>: [...] },
//     note?: { id, label, placeholder }, consent: { id, label, linkLabel, linkTo } }
//   { id, type: "thanks", title, body, actions: [{ kind: "call" | "whatsapp", label, href }] }
import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import PhoneAndroidRoundedIcon from "@mui/icons-material/PhoneAndroidRounded";
import EventAvailableRoundedIcon from "@mui/icons-material/EventAvailableRounded";
import SmartToyRoundedIcon from "@mui/icons-material/SmartToyRounded";
import CloudRoundedIcon from "@mui/icons-material/CloudRounded";
import HelpOutlineRoundedIcon from "@mui/icons-material/HelpOutlineRounded";
import RestaurantRoundedIcon from "@mui/icons-material/RestaurantRounded";
import HandymanRoundedIcon from "@mui/icons-material/HandymanRounded";
import CleaningServicesRoundedIcon from "@mui/icons-material/CleaningServicesRounded";
import MedicalServicesRoundedIcon from "@mui/icons-material/MedicalServicesRounded";
import StorefrontRoundedIcon from "@mui/icons-material/StorefrontRounded";
import BusinessCenterRoundedIcon from "@mui/icons-material/BusinessCenterRounded";
import AutorenewRoundedIcon from "@mui/icons-material/AutorenewRounded";
import UpdateRoundedIcon from "@mui/icons-material/UpdateRounded";
import HighlightOffRoundedIcon from "@mui/icons-material/HighlightOffRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import ScheduleRoundedIcon from "@mui/icons-material/ScheduleRounded";
import CallRoundedIcon from "@mui/icons-material/CallRounded";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";

// Kept in sync with Contact.jsx/Footer.jsx/Imprint.jsx.
const PHONE = "+4915754258305";
const PHONE_WHATSAPP = "4915754258305"; // wa.me wants digits only, no "+"

export const REQUEST_FORM_STEPS = [
  {
    id: "need",
    type: "tiles",
    multiple: true,
    question: "Was brauchst du?",
    options: [
      { value: "website", label: "Webseite", Icon: LanguageRoundedIcon },
      { value: "app", label: "App", Icon: PhoneAndroidRoundedIcon },
      { value: "booking", label: "Online-Terminbuchung", Icon: EventAvailableRoundedIcon },
      { value: "ai", label: "KI und Automatisierung", Icon: SmartToyRoundedIcon },
      { value: "hosting", label: "Hosting und Betreuung", Icon: CloudRoundedIcon },
      {
        value: "unsure",
        label: "Weiß ich noch nicht",
        Icon: HelpOutlineRoundedIcon,
        exclusive: true,
      },
    ],
  },
  {
    id: "industry",
    type: "tiles",
    question: "In welcher Branche bist du?",
    options: [
      { value: "gastro", label: "Gastronomie", Icon: RestaurantRoundedIcon },
      { value: "handwerk", label: "Handwerk", Icon: HandymanRoundedIcon },
      {
        value: "cleaning",
        label: "Reinigung und Dienstleistung",
        Icon: CleaningServicesRoundedIcon,
      },
      { value: "health", label: "Praxis und Gesundheit", Icon: MedicalServicesRoundedIcon },
      { value: "retail", label: "Einzelhandel", Icon: StorefrontRoundedIcon },
      { value: "other", label: "Sonstiges", Icon: BusinessCenterRoundedIcon },
    ],
  },
  {
    id: "hasWebsite",
    type: "tiles",
    question: "Hast du schon eine Webseite?",
    options: [
      {
        value: "redo",
        label: "Ja, soll neu gemacht werden",
        Icon: AutorenewRoundedIcon,
        followUp: {
          id: "websiteUrl",
          label: "Aktuelle Webseite (optional)",
          placeholder: "https://…",
          type: "url",
        },
      },
      {
        value: "improve",
        label: "Ja, soll verbessert werden",
        Icon: UpdateRoundedIcon,
        followUp: {
          id: "websiteUrl",
          label: "Aktuelle Webseite (optional)",
          placeholder: "https://…",
          type: "url",
        },
      },
      { value: "none", label: "Nein", Icon: HighlightOffRoundedIcon },
    ],
  },
  {
    id: "timeline",
    type: "tiles",
    question: "Bis wann brauchst du es?",
    options: [
      { value: "asap", label: "So schnell wie möglich", Icon: BoltRoundedIcon },
      { value: "soon", label: "In 1 bis 3 Monaten", Icon: CalendarMonthRoundedIcon },
      { value: "flexible", label: "Flexibel", Icon: ScheduleRoundedIcon },
    ],
  },
  {
    id: "contact",
    type: "tiles",
    question: "Wie sollen wir uns melden?",
    options: [
      { value: "call", label: "Anruf", Icon: CallRoundedIcon },
      { value: "whatsapp", label: "WhatsApp", Icon: WhatsAppIcon },
      { value: "email", label: "E-Mail", Icon: EmailRoundedIcon },
    ],
  },
  {
    id: "details",
    type: "fields",
    question: "Wie können wir dich erreichen?",
    dependsOn: "contact",
    fieldsByAnswer: {
      call: [{ id: "phone", label: "Telefonnummer", type: "tel", autoComplete: "tel" }],
      whatsapp: [{ id: "phone", label: "Telefonnummer", type: "tel", autoComplete: "tel" }],
      email: [{ id: "email", label: "E-Mail-Adresse", type: "email", autoComplete: "email" }],
    },
    nameField: { id: "name", label: "Name", autoComplete: "name" },
    note: {
      id: "note",
      label: "Noch etwas, das wir wissen sollten?",
      placeholder: "Optional",
    },
    consent: {
      id: "privacy",
      label: "Ich habe die",
      linkLabel: "Datenschutzerklärung",
      linkTo: "/datenschutz",
      labelSuffix: "gelesen und bin einverstanden.",
    },
  },
  {
    id: "thanks",
    type: "thanks",
    title: "Danke!",
    body: "Wir melden uns innerhalb von 24 Stunden.",
    actions: [
      { kind: "call", label: "Jetzt anrufen", href: `tel:${PHONE}` },
      {
        kind: "whatsapp",
        label: "WhatsApp schreiben",
        href: `https://wa.me/${PHONE_WHATSAPP}`,
      },
    ],
  },
];
