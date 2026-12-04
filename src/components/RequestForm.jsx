import { Box, Typography } from "@mui/material";
import GlowCard from "./GlowCard.jsx";
import MultiStepForm from "./MultiStepForm.jsx";
import { REQUEST_FORM_STEPS } from "../data/requestFormConfig.js";

// Kept in sync with Contact.jsx/Footer.jsx/Imprint.jsx.
const EMAIL = "bayar-solutions@outlook.de";
const PHONE = "+4915754258305";
const PHONE_DISPLAY = "0157 54258305";

// Fires a Google Tag Manager custom event for one form step (GTM container
// loaded in index.html). `window.dataLayer` is defined synchronously by that
// inline snippet before anything else on the page runs, so this is safe to
// call immediately — still guarded so analytics can never break the form,
// e.g. if an ad blocker stripped the GTM script.
function trackStep(stepId, index) {
  try {
    window.dataLayer?.push({ event: "formular_schritt", schritt: stepId, index });
  } catch {
    // analytics must never break the form
  }
}

async function submitRequest(payload) {
  const res = await fetch("/api/kontakt", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
}

/**
 * Bayar-Solutions-specific instance of the generic MultiStepForm — wires up
 * the question config, the /api/kontakt submit call and GTM step tracking.
 * Rendered directly inline on the page next to Contact.jsx's quick-contact
 * card (no dialog/modal — a button-triggered overlay read as clunky on
 * mobile, see the card-layout note in Contact.jsx).
 */
export default function RequestForm() {
  return (
    <GlowCard accentColor="#1DB8AA" sx={(theme) => ({ background: theme.palette.background.paper })}>
      <Box sx={{ p: { xs: 3, md: 4 } }}>
        <Typography sx={{ fontWeight: 700, fontSize: 17, mb: 2.5 }}>Projekt anfragen</Typography>
        <MultiStepForm
          steps={REQUEST_FORM_STEPS}
          onSubmit={submitRequest}
          onStepChange={trackStep}
          fallbackPhone={PHONE}
          fallbackPhoneDisplay={PHONE_DISPLAY}
          fallbackEmail={EMAIL}
        />
      </Box>
    </GlowCard>
  );
}
