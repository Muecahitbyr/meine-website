import { Box, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import RocketLaunchRoundedIcon from "@mui/icons-material/RocketLaunchRounded";

// Sits in the same preview slot a screenshot or WebsitePreviewPanel would
// use, for a project that isn't live yet — calmer than a diagonal "Coming
// soon" sash, which read as more discount-sticker than B2B-premium.
export default function ComingSoonPreview({ label, aspectRatio = "16/10" }) {
  return (
    <Box
      sx={(theme) => ({
        aspectRatio,
        borderRadius: "8px",
        border: `1px solid ${theme.palette.divider}`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 1,
        backgroundColor:
          theme.palette.mode === "dark"
            ? "rgba(255,255,255,0.03)"
            : alpha(theme.palette.primary.main, 0.05),
      })}
    >
      <Box
        sx={(theme) => ({
          width: 44,
          height: 44,
          borderRadius: "12px",
          display: "grid",
          placeItems: "center",
          backgroundColor: alpha(theme.palette.primary.main, 0.12),
          color: "primary.main",
        })}
      >
        <RocketLaunchRoundedIcon sx={{ fontSize: 22 }} />
      </Box>
      <Typography sx={{ fontWeight: 700, fontSize: 13, color: "text.secondary", letterSpacing: 0.2 }}>
        {label}
      </Typography>
    </Box>
  );
}
