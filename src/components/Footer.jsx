import { Box, Container, Typography, Stack, IconButton } from "@mui/material";
import InstagramIcon from "@mui/icons-material/Instagram";
import { useTranslation } from "react-i18next";
import { Link as RouterLink } from "react-router-dom";
import { COOKIE_CONSENT_KEY } from "./CookieConsent.jsx";

// Kept in sync with Contact.jsx, Imprint.jsx and the telephone field in
// index.html's ProfessionalService JSON-LD.
const PHONE = "+4915754258305";
const PHONE_DISPLAY = "0157 54258305";

export default function Footer() {
  const { t } = useTranslation("common");
  const year = new Date().getFullYear();

  return (
    <Box
      sx={(theme) => ({
        py: 5,
        borderTop: `1px solid ${theme.palette.divider}`,
      })}
    >
      <Container
        maxWidth="lg"
        sx={{
          display: "flex",
          justifyContent: { xs: "center", sm: "space-between" },
          alignItems: "center",
          flexDirection: { xs: "column", sm: "row" },
          gap: 2,
        }}
      >
        <Typography
          color="text.secondary"
          variant="body2"
          sx={{ textAlign: { xs: "center", sm: "left" } }}
        >
          © {year} – {t("footer.role")}
        </Typography>

        <Stack
          direction="row"
          useFlexGap
          sx={{
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            columnGap: 2.5,
            rowGap: 1,
          }}
        >
          <Typography
            component={RouterLink}
            to="/#apps"
            variant="body2"
            sx={{
              color: "text.secondary",
              textDecoration: "none",
              "&:hover": { color: "text.primary" },
            }}
          >
            {t("footer.appsLink")}
          </Typography>
          <Typography
            component={RouterLink}
            to="/webseiten-kaufbeuren"
            variant="body2"
            sx={{
              color: "text.secondary",
              textDecoration: "none",
              "&:hover": { color: "text.primary" },
            }}
          >
            {t("footer.webLink")}
          </Typography>
          <Typography
            component={RouterLink}
            to="/app-entwicklung-kaufbeuren"
            variant="body2"
            sx={{
              color: "text.secondary",
              textDecoration: "none",
              "&:hover": { color: "text.primary" },
            }}
          >
            {t("footer.appLink")}
          </Typography>
          <Typography
            component={RouterLink}
            to="/ki-automatisierung"
            variant="body2"
            sx={{
              color: "text.secondary",
              textDecoration: "none",
              "&:hover": { color: "text.primary" },
            }}
          >
            {t("footer.aiLink")}
          </Typography>
          <Typography
            component={RouterLink}
            to="/seo-kaufbeuren"
            variant="body2"
            sx={{
              color: "text.secondary",
              textDecoration: "none",
              "&:hover": { color: "text.primary" },
            }}
          >
            {t("footer.seoLink")}
          </Typography>
          <Typography
            component={RouterLink}
            to="/ratgeber/webseite-kosten-kaufbeuren"
            variant="body2"
            sx={{
              color: "text.secondary",
              textDecoration: "none",
              "&:hover": { color: "text.primary" },
            }}
          >
            {t("footer.ratgeberLink")}
          </Typography>
          <Typography
            component={RouterLink}
            to="/projekte"
            variant="body2"
            sx={{
              color: "text.secondary",
              textDecoration: "none",
              "&:hover": { color: "text.primary" },
            }}
          >
            {t("footer.projectsLink")}
          </Typography>
          <Typography
            component="a"
            href={`tel:${PHONE}`}
            variant="body2"
            sx={{
              color: "text.secondary",
              textDecoration: "none",
              "&:hover": { color: "text.primary" },
            }}
          >
            {PHONE_DISPLAY}
          </Typography>
          <Typography
            component={RouterLink}
            to="/datenschutz"
            variant="body2"
            sx={{
              color: "text.secondary",
              textDecoration: "none",
              "&:hover": { color: "text.primary" },
            }}
          >
            Datenschutz
          </Typography>
          <Typography
            component={RouterLink}
            to="/impressum"
            variant="body2"
            sx={{
              color: "text.secondary",
              textDecoration: "none",
              "&:hover": { color: "text.primary" },
            }}
          >
            Impressum
          </Typography>
          <Typography
            component="button"
            type="button"
            onClick={() => {
              try {
                localStorage.removeItem(COOKIE_CONSENT_KEY);
              } catch {
                // nothing to clear if storage isn't available
              }
              window.location.reload();
            }}
            variant="body2"
            sx={{
              color: "text.secondary",
              background: "none",
              border: "none",
              font: "inherit",
              cursor: "pointer",
              p: 0,
              "&:hover": { color: "text.primary" },
            }}
          >
            Cookie-Einstellungen
          </Typography>
          <IconButton
            component="a"
            href="https://www.instagram.com/bayarsolutions/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("footer.instagramAria")}
            size="small"
            sx={{
              color: "text.secondary",
              "&:hover": { color: "text.primary" },
            }}
          >
            <InstagramIcon fontSize="small" />
          </IconButton>
        </Stack>
      </Container>
    </Box>
  );
}
