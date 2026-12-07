import { useEffect, useState } from "react";
import { Box, Button, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

// Shared with Footer.jsx's "Cookie-Einstellungen" link, which clears this
// key and reloads the page so the banner (and the consent question) comes
// back.
export const COOKIE_CONSENT_KEY = "cookie-consent";

const GTM_ID = "GTM-PF7RHZGB";

// Only called after the visitor accepts — see index.html's comment on why
// the gtm.js script is never present in the static HTML itself.
function loadGtm() {
  if (document.getElementById("gtm-script")) return;
  const script = document.createElement("script");
  script.id = "gtm-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let stored;
    try {
      stored = localStorage.getItem(COOKIE_CONSENT_KEY);
    } catch {
      // storage unavailable (private mode etc.) — fall back to always asking
    }
    if (stored === "granted") {
      window.gtag?.("consent", "update", { analytics_storage: "granted" });
      loadGtm();
    } else if (stored !== "denied") {
      // Intentional one-time sync: localStorage doesn't exist during SSR
      // prerendering, so the decision can only be made client-side, after
      // mount — there's no safe lazy-initial-state equivalent here.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisible(true);
    }
  }, []);

  const decide = (granted) => {
    try {
      localStorage.setItem(COOKIE_CONSENT_KEY, granted ? "granted" : "denied");
    } catch {
      // if storage isn't available the choice just won't persist across visits
    }
    if (granted) {
      window.gtag?.("consent", "update", { analytics_storage: "granted" });
      loadGtm();
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <Box
      role="dialog"
      aria-label="Cookie-Einstellungen"
      sx={{ position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 1300, p: 2 }}
    >
      <Box
        sx={(t) => ({
          maxWidth: 760,
          mx: "auto",
          p: { xs: 2.5, md: 3 },
          borderRadius: "12px",
          border: `1px solid ${t.palette.divider}`,
          boxShadow: "0 8px 32px rgba(0,0,0,0.12), 0 4px 12px rgba(0,0,0,0.06)",
          background: t.palette.background.paper,
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "stretch", sm: "center" },
          gap: 2,
        })}
      >
        <Typography sx={{ fontSize: 13, color: "text.secondary", flex: 1 }}>
          Diese Website nutzt Google Tag Manager und Google Analytics, aber erst, wenn Sie
          zustimmen. Mehr dazu in der{" "}
          <Typography
            component={RouterLink}
            to="/datenschutz"
            sx={{ color: "primary.textAccessible", fontWeight: 700 }}
          >
            Datenschutzerklärung
          </Typography>
          .
        </Typography>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ flexShrink: 0 }}>
          <Button
            variant="outlined"
            onClick={() => decide(false)}
            sx={{ borderRadius: 9999, minHeight: 44, fontWeight: 700 }}
          >
            Ablehnen
          </Button>
          <Button
            variant="contained"
            onClick={() => decide(true)}
            sx={{ borderRadius: 9999, minHeight: 44, fontWeight: 700, boxShadow: "none" }}
          >
            Akzeptieren
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
