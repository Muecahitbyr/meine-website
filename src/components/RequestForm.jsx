import { useEffect, useState } from "react";
import { Dialog, DialogContent, Box, Typography, IconButton, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import MultiStepForm from "./MultiStepForm.jsx";
import { REQUEST_FORM_STEPS } from "../data/requestFormConfig.js";

// Kept in sync with Contact.jsx/Footer.jsx/Imprint.jsx.
const EMAIL = "bayar-solutions@outlook.de";
const PHONE = "+4915754258305";
const PHONE_DISPLAY = "0157 54258305";

// Pushes a Google Tag Manager custom event for one form step (GTM container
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
 * the question config, the /api/kontakt submit call and GTM step tracking,
 * and hosts it in a mobile-first Dialog. Opened from Contact.jsx.
 */
export default function RequestForm({ open, onClose }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));

  // MUI's Dialog scroll-lock only sets `overflow: hidden` on <body>, but
  // globals.css pins body to `height: 100%`, which makes <html> — not body —
  // the element that actually scrolls on this page. Without this, the page
  // behind the dialog keeps scrolling. Restores whatever inline value (if
  // any) was there before, not just "".
  useEffect(() => {
    if (!open) return undefined;
    const html = document.documentElement;
    const previousOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = previousOverflow;
    };
  }, [open]);

  // Bumped every time the dialog opens so MultiStepForm remounts with a
  // clean slate instead of resuming a previous attempt's half-filled state.
  const [instanceKey, setInstanceKey] = useState(0);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullScreen={fullScreen}
      maxWidth="sm"
      fullWidth
      TransitionProps={{
        onExited: () => setInstanceKey((k) => k + 1),
      }}
      PaperProps={{ sx: { borderRadius: fullScreen ? 0 : "16px" } }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 3.5,
          pt: 3,
        }}
      >
        <Typography sx={{ fontWeight: 700, fontSize: 15, color: "text.secondary" }}>
          Projekt anfragen
        </Typography>
        <IconButton aria-label="Schließen" onClick={onClose}>
          <CloseRoundedIcon />
        </IconButton>
      </Box>

      <DialogContent sx={{ px: 3.5, pb: 4, pt: 2 }}>
        {open && (
          <MultiStepForm
            key={instanceKey}
            steps={REQUEST_FORM_STEPS}
            onSubmit={submitRequest}
            onStepChange={trackStep}
            fallbackPhone={PHONE}
            fallbackPhoneDisplay={PHONE_DISPLAY}
            fallbackEmail={EMAIL}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
