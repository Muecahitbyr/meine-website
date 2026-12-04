import { useEffect, useMemo, useRef, useState } from "react";
import {
  Box,
  Typography,
  ButtonBase,
  Button,
  TextField,
  Checkbox,
  LinearProgress,
  IconButton,
  CircularProgress,
  Alert,
  Link as MuiLink,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import CallRoundedIcon from "@mui/icons-material/CallRounded";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import { Link as RouterLink } from "react-router-dom";

const EASE = [0.25, 0.46, 0.45, 0.94];
const AUTO_ADVANCE_DELAY = 260; // ms — lets the tap/highlight feedback register before the step changes

const ACTION_ICONS = { call: CallRoundedIcon, whatsapp: WhatsAppIcon };

function TileButton({ label, Icon, selected, onClick }) {
  return (
    <ButtonBase
      onClick={onClick}
      aria-pressed={selected}
      sx={(t) => ({
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        p: 2,
        minHeight: 60,
        width: "100%",
        // Grid/flex items default to min-width: auto, i.e. they refuse to
        // shrink below their content's unwrapped width — without this, a
        // long label (e.g. "KI und Automatisierung") forces its whole grid
        // column wider than the viewport instead of wrapping, pushing the
        // tile off-screen on narrow phones.
        minWidth: 0,
        borderRadius: "12px",
        textAlign: "left",
        border: `1px solid ${selected ? t.palette.primary.main : t.palette.divider}`,
        backgroundColor: selected ? alpha(t.palette.primary.main, 0.08) : t.palette.background.paper,
        boxShadow: selected ? "none" : "0 1px 3px rgba(0,0,0,0.04)",
        transition: "border-color 150ms ease, background-color 150ms ease, box-shadow 150ms ease, transform 80ms ease",
        "&:active": { transform: "scale(0.97)" },
      })}
    >
      {Icon && (
        <Box
          sx={(t) => ({
            width: 44,
            height: 44,
            flexShrink: 0,
            borderRadius: "10px",
            display: "grid",
            placeItems: "center",
            backgroundColor: alpha(t.palette.primary.main, 0.1),
            color: "primary.textAccessible",
          })}
        >
          <Icon sx={{ fontSize: 24 }} />
        </Box>
      )}
      <Typography sx={{ fontWeight: 600, fontSize: 15.5, lineHeight: 1.35, flex: 1, minWidth: 0 }}>
        {label}
      </Typography>
      {selected && (
        <CheckRoundedIcon sx={{ fontSize: 20, color: "primary.textAccessible", flexShrink: 0 }} />
      )}
    </ButtonBase>
  );
}

function StepShell({ heading, headingRef, children }) {
  return (
    <Box>
      <Typography
        ref={headingRef}
        tabIndex={-1}
        component="h3"
        sx={{ fontSize: 21, fontWeight: 700, mb: 2.5, outline: "none" }}
      >
        {heading}
      </Typography>
      {children}
    </Box>
  );
}

/**
 * Generic, config-driven multi-step "tap more than type" form.
 *
 * Takes a `steps` array (see src/data/requestFormConfig.js for the shape
 * and a real example) and renders tile-selection steps, a final name/
 * contact-details step and a thank-you step — nothing in here knows about
 * Bayar Solutions specifically, so the same component can be reused on
 * client sites with their own `steps` config and `onSubmit`.
 *
 * Honeypot + a minimum-fill-time check are built in: a visually-hidden
 * field most bots auto-fill, and a `startedAt` timestamp the caller's
 * `onSubmit`/backend can use to reject near-instant submissions. Real
 * validation of the actual request still has to happen server-side —
 * this only keeps obviously-automated noise out of the payload.
 */
export default function MultiStepForm({
  steps,
  onSubmit,
  onStepChange,
  fallbackPhone,
  fallbackPhoneDisplay,
  fallbackEmail,
}) {
  const reducedMotion = useReducedMotion();
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [fieldValues, setFieldValues] = useState({});
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [direction, setDirection] = useState(1);
  const startedAtRef = useRef(Date.now());
  const headingRef = useRef(null);
  const advanceTimerRef = useRef(null);

  useEffect(() => () => clearTimeout(advanceTimerRef.current), []);

  const step = steps[stepIndex];
  const lastIndex = steps.length - 1;

  useEffect(() => {
    onStepChange?.(step.id, stepIndex);
    headingRef.current?.focus();
    // Only re-run when the step actually changes — onStepChange is expected
    // to be referentially stable-ish (it isn't tracked as a dependency on
    // purpose, matching how step-change trackers are normally wired).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepIndex]);

  const progress = step.type === "thanks" ? 100 : Math.round((stepIndex / lastIndex) * 100);

  function goTo(nextIndex) {
    clearTimeout(advanceTimerRef.current);
    setDirection(nextIndex > stepIndex ? 1 : -1);
    setStepIndex(nextIndex);
  }

  function selectTile(targetStep, option) {
    if (targetStep.multiple) {
      setAnswers((prev) => {
        const current = prev[targetStep.id] || [];
        let next;
        if (option.exclusive) {
          next = current.includes(option.value) ? [] : [option.value];
        } else if (current.includes(option.value)) {
          next = current.filter((v) => v !== option.value);
        } else {
          const withoutExclusive = current.filter((v) => {
            const opt = targetStep.options.find((o) => o.value === v);
            return !opt?.exclusive;
          });
          next = [...withoutExclusive, option.value];
        }
        return { ...prev, [targetStep.id]: next };
      });
      return;
    }

    setAnswers((prev) => ({ ...prev, [targetStep.id]: option.value }));

    if (!option.followUp) {
      clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = setTimeout(() => {
        setDirection(1);
        setStepIndex((i) => Math.min(i + 1, lastIndex));
      }, AUTO_ADVANCE_DELAY);
    }
  }

  function setField(id, value) {
    setFieldValues((prev) => ({ ...prev, [id]: value }));
    setFieldErrors((prev) => (prev[id] ? { ...prev, [id]: null } : prev));
  }

  function validateDetailsStep(detailsStep) {
    const errors = {};
    const name = (fieldValues[detailsStep.nameField.id] || "").trim();
    if (!name) errors[detailsStep.nameField.id] = "Bitte Name angeben.";

    const channel = answers[detailsStep.dependsOn];
    const channelFields = detailsStep.fieldsByAnswer[channel] || [];
    for (const f of channelFields) {
      const value = (fieldValues[f.id] || "").trim();
      if (!value) {
        errors[f.id] = "Pflichtfeld.";
      } else if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        errors[f.id] = "Bitte eine gültige E-Mail-Adresse angeben.";
      } else if (f.type === "tel" && value.replace(/[^0-9]/g, "").length < 6) {
        errors[f.id] = "Bitte eine gültige Telefonnummer angeben.";
      }
    }

    if (!fieldValues[detailsStep.consent.id]) {
      errors[detailsStep.consent.id] = "Bitte bestätigen, um fortzufahren.";
    }

    return errors;
  }

  function buildPayload(detailsStep) {
    const labelOf = (s, value) => s.options.find((o) => o.value === value)?.label || value;
    const labelsOf = (s, values) => (values || []).map((v) => labelOf(s, v));

    const payload = { startedAt: startedAtRef.current, nickname: fieldValues._nickname || "" };

    for (const s of steps) {
      if (s.type !== "tiles") continue;
      if (s.multiple) {
        payload[s.id] = answers[s.id] || [];
        payload[`${s.id}Labels`] = labelsOf(s, answers[s.id]);
      } else {
        payload[s.id] = answers[s.id] || null;
        payload[`${s.id}Label`] = answers[s.id] ? labelOf(s, answers[s.id]) : null;
        const chosenOption = s.options.find((o) => o.value === answers[s.id]);
        if (chosenOption?.followUp) {
          payload[chosenOption.followUp.id] = fieldValues[chosenOption.followUp.id] || "";
        }
      }
    }

    payload[detailsStep.nameField.id] = fieldValues[detailsStep.nameField.id] || "";
    const channel = answers[detailsStep.dependsOn];
    for (const f of detailsStep.fieldsByAnswer[channel] || []) {
      payload[f.id] = fieldValues[f.id] || "";
    }
    payload[detailsStep.note.id] = fieldValues[detailsStep.note.id] || "";
    payload[detailsStep.consent.id] = !!fieldValues[detailsStep.consent.id];

    return payload;
  }

  async function handleSubmitDetails(detailsStep) {
    const errors = validateDetailsStep(detailsStep);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setSubmitError(null);
    setSubmitting(true);
    try {
      await onSubmit(buildPayload(detailsStep));
      setSubmitting(false);
      goTo(Math.min(stepIndex + 1, lastIndex));
    } catch {
      setSubmitting(false);
      setSubmitError(
        "Das hat leider nicht geklappt. Bitte versuch es noch einmal, oder melde dich direkt bei uns.",
      );
    }
  }

  const canGoBack = stepIndex > 0 && step.type !== "thanks";

  const stepContent = useMemo(() => {
    if (step.type === "tiles") {
      const selectedOption = !step.multiple
        ? step.options.find((o) => o.value === answers[step.id])
        : null;
      const followUp = selectedOption?.followUp;
      const selectedValues = step.multiple ? answers[step.id] || [] : [];

      return (
        <StepShell heading={step.question} headingRef={headingRef}>
          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1.5 }}>
            {step.options.map((option) => (
              <TileButton
                key={option.value}
                label={option.label}
                Icon={option.Icon}
                selected={
                  step.multiple
                    ? selectedValues.includes(option.value)
                    : answers[step.id] === option.value
                }
                onClick={() => selectTile(step, option)}
              />
            ))}
          </Box>

          {followUp && (
            <TextField
              fullWidth
              type={followUp.type || "text"}
              label={followUp.label}
              placeholder={followUp.placeholder}
              value={fieldValues[followUp.id] || ""}
              onChange={(e) => setField(followUp.id, e.target.value)}
              sx={{ mt: 2.5 }}
            />
          )}

          {(step.multiple || followUp) && (
            <Button
              fullWidth
              variant="contained"
              disabled={step.multiple && selectedValues.length === 0}
              onClick={() => goTo(Math.min(stepIndex + 1, lastIndex))}
              sx={{
                mt: 3,
                borderRadius: 9999,
                py: 1.5,
                fontSize: 15.5,
                fontWeight: 700,
                color: "primary.contrastText",
              }}
            >
              Weiter
            </Button>
          )}
        </StepShell>
      );
    }

    if (step.type === "fields") {
      const channel = answers[step.dependsOn];
      const channelFields = step.fieldsByAnswer[channel] || [];

      return (
        <StepShell heading={step.question} headingRef={headingRef}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2.25 }}>
            <TextField
              fullWidth
              label={step.nameField.label}
              autoComplete={step.nameField.autoComplete}
              value={fieldValues[step.nameField.id] || ""}
              onChange={(e) => setField(step.nameField.id, e.target.value)}
              error={!!fieldErrors[step.nameField.id]}
              helperText={fieldErrors[step.nameField.id] || ""}
            />

            {channelFields.map((f) =>
              f.type === "tel" ? (
                <TextField
                  key={f.id}
                  fullWidth
                  type="tel"
                  inputMode="tel"
                  label={f.label}
                  autoComplete={f.autoComplete}
                  value={fieldValues[f.id] || ""}
                  onChange={(e) => {
                    // Nur Ziffern, optional ein führendes "+" für die
                    // Landesvorwahl (z.B. "+49…") — alles andere wird beim
                    // Tippen direkt entfernt statt erst bei der Validierung
                    // bemängelt.
                    const raw = e.target.value;
                    const leadingPlus = raw.trimStart().startsWith("+") ? "+" : "";
                    const digits = raw.replace(/[^0-9]/g, "");
                    setField(f.id, leadingPlus + digits);
                  }}
                  error={!!fieldErrors[f.id]}
                  helperText={fieldErrors[f.id] || ""}
                />
              ) : (
                <TextField
                  key={f.id}
                  fullWidth
                  type={f.type}
                  label={f.label}
                  autoComplete={f.autoComplete}
                  value={fieldValues[f.id] || ""}
                  onChange={(e) => setField(f.id, e.target.value)}
                  error={!!fieldErrors[f.id]}
                  helperText={fieldErrors[f.id] || ""}
                />
              ),
            )}

            <TextField
              fullWidth
              multiline
              minRows={2}
              label={step.note.label}
              placeholder={step.note.placeholder}
              value={fieldValues[step.note.id] || ""}
              onChange={(e) => setField(step.note.id, e.target.value)}
            />

            {/* Honeypot — visually hidden and excluded from AT, bait for bots that
                auto-fill every field they can find. A real visitor never sees or
                touches this, so a non-empty value server-side means "not human". */}
            <Box
              aria-hidden="true"
              sx={{
                position: "absolute",
                // Literal pixel strings, not bare numbers — MUI's sx sizing
                // transform turns a bare 0–1 number into a *percentage*
                // (width: 1 → "100%"), which blew this box up to fill its
                // positioned ancestor and forced an unwanted scrollbar on
                // the whole dialog.
                width: "1px",
                height: "1px",
                overflow: "hidden",
                clip: "rect(0,0,0,0)",
                whiteSpace: "nowrap",
              }}
            >
              <input
                type="text"
                name="nickname"
                tabIndex={-1}
                autoComplete="off"
                value={fieldValues._nickname || ""}
                onChange={(e) => setField("_nickname", e.target.value)}
              />
            </Box>

            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
              <Checkbox
                id="request-form-consent"
                checked={!!fieldValues[step.consent.id]}
                onChange={(e) => setField(step.consent.id, e.target.checked)}
                size="small"
                sx={{ p: 0, mt: "2px" }}
              />
              <Typography
                component="label"
                htmlFor="request-form-consent"
                sx={{ fontSize: 13, color: "text.secondary", lineHeight: 1.5 }}
              >
                {step.consent.label}{" "}
                <MuiLink
                  component={RouterLink}
                  to={step.consent.linkTo}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  sx={{ color: "primary.textAccessible", fontWeight: 600 }}
                >
                  {step.consent.linkLabel}
                </MuiLink>{" "}
                {step.consent.labelSuffix}
              </Typography>
            </Box>
            {fieldErrors[step.consent.id] && (
              <Typography sx={{ fontSize: 12, color: "error.main", mt: -1 }}>
                {fieldErrors[step.consent.id]}
              </Typography>
            )}

            {submitError && (
              <Alert severity="error" sx={{ fontSize: 13 }}>
                {submitError}
                {(fallbackPhone || fallbackEmail) && (
                  <Box sx={{ mt: 0.5 }}>
                    {fallbackPhone && (
                      <MuiLink href={`tel:${fallbackPhone}`} sx={{ fontWeight: 700, mr: 2 }}>
                        {fallbackPhoneDisplay || fallbackPhone}
                      </MuiLink>
                    )}
                    {fallbackEmail && (
                      <MuiLink href={`mailto:${fallbackEmail}`} sx={{ fontWeight: 700 }}>
                        {fallbackEmail}
                      </MuiLink>
                    )}
                  </Box>
                )}
              </Alert>
            )}

            <Button
              fullWidth
              variant="contained"
              disabled={submitting}
              onClick={() => handleSubmitDetails(step)}
              sx={{ borderRadius: 9999, py: 1.5, fontSize: 15.5, fontWeight: 700, color: "primary.contrastText" }}
            >
              {submitting ? <CircularProgress size={20} sx={{ color: "inherit" }} /> : "Anfrage senden"}
            </Button>
          </Box>
        </StepShell>
      );
    }

    // step.type === "thanks"
    return (
      <Box sx={{ textAlign: "center", py: 1.5 }}>
        <CheckCircleRoundedIcon sx={{ fontSize: 60, color: "primary.textAccessible", mb: 2 }} />
        <Typography component="h3" tabIndex={-1} ref={headingRef} sx={{ fontSize: 23, fontWeight: 700, outline: "none" }}>
          {step.title}
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1.25, mb: 3.5, fontSize: 16 }}>
          {step.body}
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
          {step.actions.map((action) => {
            const Icon = ACTION_ICONS[action.kind];
            return (
              <Button
                key={action.kind}
                component="a"
                href={action.href}
                target={action.kind === "whatsapp" ? "_blank" : undefined}
                rel={action.kind === "whatsapp" ? "noopener noreferrer" : undefined}
                variant={action.kind === "call" ? "contained" : "outlined"}
                startIcon={Icon ? <Icon /> : undefined}
                fullWidth
                sx={{
                  borderRadius: 9999,
                  py: 1.5,
                  fontSize: 15.5,
                  fontWeight: 700,
                  ...(action.kind === "call"
                    ? { color: "primary.contrastText" }
                    : { borderColor: "primary.textAccessible", color: "primary.textAccessible" }),
                }}
              >
                {action.label}
              </Button>
            );
          })}
        </Box>
      </Box>
    );
    // Deliberately excludes most state from deps — this block only needs to
    // re-render when the user-visible pieces it reads actually change; a
    // mouse-move-sized re-render storm here is what regresses the step
    // transition's smoothness.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, answers, fieldValues, fieldErrors, submitting, submitError]);

  return (
    <Box>
      {step.type !== "thanks" && (
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, mb: 3 }}>
          {canGoBack ? (
            <IconButton
              aria-label="Zurück"
              onClick={() => goTo(stepIndex - 1)}
              sx={{ color: "text.secondary", width: 40, height: 40 }}
            >
              <ArrowBackRoundedIcon />
            </IconButton>
          ) : (
            <Box sx={{ width: 40 }} />
          )}
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={(t) => ({
              flex: 1,
              height: 8,
              borderRadius: 999,
              backgroundColor: alpha(t.palette.primary.main, 0.12),
              "& .MuiLinearProgress-bar": { backgroundColor: "primary.main", borderRadius: 999 },
            })}
          />
        </Box>
      )}

      <motion.div layout={!reducedMotion} transition={{ layout: { duration: 0.22, ease: EASE } }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step.id}
            initial={reducedMotion ? false : { opacity: 0, x: 12 * direction }}
            animate={{ opacity: 1, x: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, x: -12 * direction }}
            transition={{ duration: 0.22, ease: EASE }}
          >
            {stepContent}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </Box>
  );
}
