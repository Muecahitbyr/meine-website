import { Box, Typography } from "@mui/material";

// Stylised "this is a live website" preview — a small browser-chrome bar
// over a centred logo/icon. Deliberately not a live <iframe> of the real
// site: a cross-origin iframe can't be styled or cropped from here, so the
// embedded site's own cookie-consent banner (if it has one, e.g. MBPlaner's)
// renders as-is, cramped, inside it. A static panel sidesteps that
// entirely and lets us control the size ourselves.
const CHROME_DOTS = ["#FF5F57", "#FEBC2E", "#28C840"];

export default function WebsitePreviewPanel({ link, icon, aspectRatio = "16/10" }) {
  let domain = link;
  try {
    domain = new URL(link).hostname.replace(/^www\./, "");
  } catch {
    // link wasn't a full URL — show it verbatim
  }

  return (
    <Box
      sx={(theme) => ({
        position: "relative",
        aspectRatio,
        borderRadius: "8px",
        overflow: "hidden",
        border: `1px solid ${theme.palette.divider}`,
        display: "flex",
        flexDirection: "column",
        background:
          theme.palette.mode === "dark"
            ? "linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(29,184,170,0.08) 100%)"
            : "linear-gradient(135deg, #FFFFFF 0%, rgba(29,184,170,0.09) 100%)",
      })}
    >
      <Box
        sx={(theme) => ({
          display: "flex",
          alignItems: "center",
          gap: 0.6,
          px: 1.25,
          py: 0.85,
          flexShrink: 0,
          backgroundColor: theme.palette.background.paper,
          borderBottom: `1px solid ${theme.palette.divider}`,
        })}
      >
        {CHROME_DOTS.map((c) => (
          <Box key={c} sx={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: c }} />
        ))}
        <Typography
          sx={{
            ml: 1,
            fontSize: 11.5,
            fontWeight: 600,
            color: "text.secondary",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {domain}
        </Typography>
      </Box>

      <Box sx={{ flex: 1, display: "grid", placeItems: "center" }}>
        <Box
          component="img"
          src={icon}
          alt=""
          loading="lazy"
          sx={{
            width: { xs: 56, md: 64 },
            height: { xs: 56, md: 64 },
            borderRadius: "14px",
            boxShadow: "0 10px 28px rgba(0,0,0,0.14)",
          }}
        />
      </Box>
    </Box>
  );
}
