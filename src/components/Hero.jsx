import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  Box,
  Button,
  Container,
  Stack,
  Typography,
  Chip,
  useMediaQuery,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useTranslation } from "react-i18next";

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

// Richer dark: adds a slight indigo layer for more colour in reduced-motion fallback
const STATIC_BG =
  "linear-gradient(135deg, #0A0E14 0%, #0c1628 30%, #0d2622 60%, #0a1420 100%)";
const EASE = [0.25, 0.46, 0.45, 0.94];

export default function Hero({ skipEntranceAnimation = false }) {
  const { t } = useTranslation("common");
  const theme = useTheme();
  const rm = useReducedMotion();
  // See App.jsx for what this means and why — on the pre-rendered first
  // paint, every "hidden" value below is swapped for its already-settled
  // one so nothing here replays an entrance that already happened visually.
  const skipHidden = rm || skipEntranceAnimation;
  // The 3 ambient blobs and the logo float below run as infinite JS-driven
  // framer-motion loops — on desktop that's cheap, but on a phone they keep
  // the main thread busy indefinitely, competing with the very first touch
  // scroll right after the page opens (same class of issue fixed for
  // GlowCard's breathing ring in d68fa2f). Touch devices skip them entirely
  // since nobody's parsing subtle background drift with a thumb over it.
  const isCoarsePointer = useMediaQuery("(pointer: coarse)");
  const skipDecorativeLoops = rm || isCoarsePointer;
  const chips = t("hero.chips", { returnObjects: true });

  // Parallax: card drifts up over first 600px of scroll — Apple-style hero exit
  const { scrollY } = useScroll();
  const cardParallaxY = useTransform(scrollY, [0, 600], [0, -60]);

  // Left column recedes faster than the card, and the video breathes in —
  // creates the layered depth you see leaving apple.com's hero as you scroll
  const contentY = useTransform(scrollY, [0, 500], [0, -70]);
  const contentOpacity = useTransform(scrollY, [0, 420], [1, 0.15]);
  const videoScale = useTransform(scrollY, [0, 700], [1, 1.12]);

  // Build flat word list for headline stagger.
  // Each entry: { text, accent, breakAfter }
  const headlineWords = [
    ...t("hero.headlinePre")
      .split(" ")
      .filter(Boolean)
      .map((w) => ({ text: w, accent: false, breakAfter: false })),
    { text: t("hero.headlineHighlight"), accent: true, breakAfter: true },
    ...t("hero.headlinePost")
      .split(" ")
      .filter(Boolean)
      .map((w) => ({ text: w, accent: false, breakAfter: false })),
  ];

  // ── Variants ──────────────────────────────────────────────────────

  const wordContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.065,
        delayChildren: rm ? 0 : 0.2,
      },
    },
  };

  const wordItem = {
    hidden: skipHidden ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: EASE },
    },
  };

  const ctaContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: rm ? 0 : 0.68,
      },
    },
  };

  const ctaItem = {
    hidden: skipHidden ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: EASE },
    },
  };

  const chipContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.07,
        delayChildren: rm ? 0 : 0.92,
      },
    },
  };

  const chipItem = {
    hidden: skipHidden ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: EASE },
    },
  };

  // Convenience: simple fade-up with per-call delay
  const fadeUp = (delay = 0) => ({
    initial: skipHidden ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, ease: EASE, delay: rm ? 0 : delay },
  });

  return (
    <Box
      component="section"
      id="home"
      sx={{
        position: "relative",
        overflow: "hidden",
        minHeight: { xs: "100svh", md: "88vh" },
        display: "flex",
        alignItems: "center",
        background: rm ? STATIC_BG : "#0A0E14",
      }}
    >
      {/* ── Background video ─────────────────────────────────────────── */}
      {!rm && (
        <motion.video
          initial={{ opacity: skipHidden ? 1 : 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          autoPlay
          muted
          loop
          playsInline
          src="/videos/coding.mp4"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 0,
            scale: videoScale,
            pointerEvents: "none",
          }}
        />
      )}

      {/* ── Dark overlay ─────────────────────────────────────────────── */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          background: {
            xs: "rgba(10,14,20,0.74)",
            md: "rgba(10,14,20,0.58)",
          },
        }}
      />

      {/* ── Ambient gradient blobs ───────────────────────────────────── */}
      {/* Blob 1 — top-left, teal glow */}
      <motion.div
        animate={skipDecorativeLoops ? {} : { x: [0, 45, -20, 0], y: [0, -30, 22, 0] }}
        transition={{
          duration: 16,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "loop",
        }}
        style={{
          position: "absolute",
          top: "-18%",
          left: "-14%",
          width: 560,
          height: 560,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(29,184,170,0.22) 0%, transparent 68%)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />
      {/* Blob 2 — bottom-right, lighter teal */}
      <motion.div
        animate={skipDecorativeLoops ? {} : { x: [0, -32, 18, 0], y: [0, 26, -16, 0] }}
        transition={{
          duration: 20,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "loop",
          delay: 4,
        }}
        style={{
          position: "absolute",
          bottom: "-16%",
          right: "-10%",
          width: 480,
          height: 480,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(78,207,195,0.14) 0%, transparent 68%)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />
      {/* Blob 3 — centre-bottom, indigo/violet for colour variety */}
      <motion.div
        animate={skipDecorativeLoops ? {} : { x: [0, 28, -18, 0], y: [0, -22, 14, 0] }}
        transition={{
          duration: 26,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "loop",
          delay: 9,
        }}
        style={{
          position: "absolute",
          bottom: "5%",
          left: "28%",
          width: 440,
          height: 440,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(99,102,241,0.10) 0%, transparent 68%)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      {/* ── Content ──────────────────────────────────────────────────── */}
      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 3,
          py: { xs: 10, md: 14 },
          width: "100%",
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: { xs: 4, md: 6 },
            alignItems: "center",
          }}
        >
          {/* ── Left column — recedes on scroll for hero-exit depth ───── */}
          <motion.div style={{ y: rm ? 0 : contentY, opacity: rm ? 1 : contentOpacity }}>
          <Box>
            {/* Logo: entrance then perpetual float */}
            <motion.div {...fadeUp(0)}>
              <motion.div
                animate={skipDecorativeLoops ? {} : { y: [0, -6, 0] }}
                transition={{
                  duration: 4,
                  ease: "easeInOut",
                  repeat: Infinity,
                  repeatType: "loop",
                  delay: 0.8,
                }}
                style={{ display: "inline-block" }}
              >
                <Box
                  component="img"
                  src="/BayerSolutionsLogo.webp"
                  alt="BAYAR-SOLUTIONS"
                  sx={{
                    height: { xs: 34, md: 42 },
                    width: "auto",
                    objectFit: "contain",
                    display: "block",
                    mb: 3,
                    filter: "brightness(0) invert(1)",
                  }}
                />
              </motion.div>
            </motion.div>

            {/* Headline — word-by-word stagger */}
            <Typography
              variant="h1"
              component="h1"
              sx={{
                mt: 1.5,
                fontSize: { xs: 38, sm: 48, md: 64 },
                lineHeight: 1.08,
                letterSpacing: "-1.5px",
                fontWeight: 800,
                color: "rgba(255,255,255,0.96)",
              }}
            >
              <motion.span
                variants={wordContainer}
                initial={skipHidden ? "visible" : "hidden"}
                animate="visible"
                style={{ display: "block" }}
              >
                {headlineWords.flatMap((word, i) => {
                  const el = (
                    <motion.span
                      key={i}
                      variants={wordItem}
                      style={{
                        display: "inline-block",
                        color: word.accent
                          ? theme.palette.primary.main
                          : "inherit",
                        // Glowing text-shadow on the teal accent word
                        textShadow: word.accent
                          ? `0 0 32px ${alpha(theme.palette.primary.main, 0.55)}, 0 0 72px ${alpha(theme.palette.primary.main, 0.22)}`
                          : "none",
                      }}
                    >
                      {word.text}
                    </motion.span>
                  );
                  // Real space characters between the words (instead of a
                  // CSS margin): with margins only, the H1's text content
                  // read "ModerneSoftware fürUnternehmen" for crawlers.
                  if (word.breakAfter) return [el, " ", <br key={`br-${i}`} />];
                  return i < headlineWords.length - 1 ? [el, " "] : [el];
                })}
              </motion.span>
            </Typography>

            {/* Subtitle */}
            <motion.div {...fadeUp(0.4)}>
              <Typography
                sx={{
                  mt: 2.5,
                  maxWidth: 520,
                  fontSize: { xs: 16, md: 17 },
                  lineHeight: 1.65,
                  color: "rgba(255,255,255,0.68)",
                }}
              >
                {t("hero.subtitle")}
              </Typography>
            </motion.div>

            {/* CTA buttons — staggered entrance */}
            <motion.div
              variants={ctaContainer}
              initial={skipHidden ? "visible" : "hidden"}
              animate="visible"
              style={{ marginTop: "28px" }}
            >
              <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
                <motion.div variants={ctaItem}>
                  <Button
                    variant="contained"
                    size="large"
                    endIcon={<ArrowForwardIcon />}
                    onClick={() => scrollTo("contact")}
                    sx={{
                      borderRadius: 9999,
                      px: 3,
                      py: 1.5,
                      fontWeight: 700,
                      color: "primary.contrastText",
                      width: { xs: "100%", sm: "auto" },
                    }}
                  >
                    {t("hero.ctaPrimary")}
                  </Button>
                </motion.div>

                <motion.div variants={ctaItem}>
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={() => scrollTo("apps")}
                    sx={{
                      borderRadius: 9999,
                      px: 3,
                      py: 1.5,
                      fontWeight: 700,
                      borderColor: "rgba(255,255,255,0.40)",
                      color: "rgba(255,255,255,0.90)",
                      width: { xs: "100%", sm: "auto" },
                      "&:hover": {
                        borderColor: "rgba(255,255,255,0.70)",
                        backgroundColor: "rgba(255,255,255,0.08)",
                      },
                    }}
                  >
                    {t("hero.ctaSecondary")}
                  </Button>
                </motion.div>
              </Stack>
            </motion.div>

            {/* Chips — staggered entrance */}
            {Array.isArray(chips) && (
              <motion.div
                variants={chipContainer}
                initial={skipHidden ? "visible" : "hidden"}
                animate="visible"
                style={{ marginTop: "24px" }}
              >
                <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1 }}>
                  {chips.map((item) => (
                    <motion.span
                      key={item}
                      variants={chipItem}
                      style={{ display: "inline-block" }}
                    >
                      <Chip
                        label={item}
                        size="small"
                        sx={{
                          borderRadius: "6px",
                          border: "1px solid rgba(255,255,255,0.18)",
                          backgroundColor: "rgba(255,255,255,0.07)",
                          color: "rgba(255,255,255,0.68)",
                          fontWeight: 600,
                          fontSize: 12,
                        }}
                      />
                    </motion.span>
                  ))}
                </Stack>
              </motion.div>
            )}
          </Box>
          </motion.div>

          {/* ── Right column — entrance + scroll parallax ────────────── */}
          {/* Outer handles entrance; inner handles parallax separately */}
          <motion.div {...fadeUp(0.15)} style={{ width: "100%" }}>
            <motion.div
              style={{
                y: rm ? 0 : cardParallaxY,
                width: "100%",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <Box
                sx={{
                  width: "100%",
                  maxWidth: 440,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <Box
                  component="img"
                  src="/BayerSolutionsLogo.webp"
                  alt="BAYAR-SOLUTIONS"
                  sx={{
                    width: { xs: "70%", md: "85%" },
                    maxWidth: 360,
                    height: "auto",
                    objectFit: "contain",
                    display: "block",
                    filter: "drop-shadow(0 20px 60px rgba(0,0,0,0.35))",
                  }}
                />
              </Box>
            </motion.div>
          </motion.div>
        </Box>
      </Container>
    </Box>
  );
}
