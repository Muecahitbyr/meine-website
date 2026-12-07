// Cloudflare Worker fuer bayar-solutions.de.
//
// Alles unter /office (und Unterpfade) wird an den echten ProjectOps-
// Ursprungsserver auf dem Hetzner-Server weitergereicht, statt von der
// statischen React-Seite beantwortet zu werden. Alles andere laeuft
// unveraendert ueber den Asset-Handler (siehe wrangler.jsonc "assets" +
// "run_worker_first" - der Worker wird fuer alle anderen Pfade gar nicht
// erst aufgerufen).
//
// SSL-Loesung: Es gibt fuer den Hetzner-Server absichtlich KEIN Zertifikat
// auf die nackte IP - stattdessen einen echten, oeffentlich aufloesbaren
// Hostnamen "ops-origin.bayar-solutions.de", der per A-Record direkt auf
// die Server-IP zeigt und fuer den nginx dort ein echtes Let's-Encrypt-
// Zertifikat hat (server_name ops-origin.bayar-solutions.de). Der Worker
// verbindet sich also ganz normal per Hostname/HTTPS dorthin - kein
// cf.resolveOverride, kein "-k"/Insecure-Modus noetig. (Historischer
// Kontext: dieselbe Origin wurde vorher schon per vercel.json-Rewrites
// genauso angesprochen, bevor die Seite auf Cloudflare Workers migriert
// wurde - siehe Git-Historie.)
const ORIGIN_HOST = "ops-origin.bayar-solutions.de";

// Empfaenger der Anfrage-Mails aus dem mehrstufigen Formular (Contact.jsx ->
// RequestForm.jsx). Bewusst gleich der sichtbaren Kontakt-E-Mail im Footer/
// Impressum/Contact.jsx.
const KONTAKT_RECIPIENT_EMAIL = "bayar-solutions@outlook.de";

// Absender fuer die Brevo-API. MUSS eine bei Brevo verifizierte Domain sein
// (Domain-Authentifizierung mit ein paar DNS-Eintraegen bei bayar-
// solutions.de in Cloudflare - siehe Setup-Hinweise). Bewusst NICHT
// "...@outlook.de": Brevo waere dafuer kein autorisierter Absender, Microsofts
// SPF/DMARC wuerde die Mail dann als Faelschung werten.
const KONTAKT_SENDER_EMAIL = "formular@bayar-solutions.de";
const KONTAKT_SENDER_NAME = "Bayar Solutions Formular";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/office" || url.pathname.startsWith("/office/")) {
      return proxyToOrigin(request, url);
    }

    if (url.pathname === "/api/kontakt") {
      if (request.method !== "POST") {
        return new Response("Method Not Allowed", { status: 405, headers: { Allow: "POST" } });
      }
      return handleKontaktRequest(request, env);
    }

    // Sollte durch run_worker_first in wrangler.jsonc eigentlich nie
    // erreicht werden - Fallback nur zur Sicherheit, falls sich die
    // Worker-Route je aendert.
    return env.ASSETS.fetch(request);
  },
};

async function proxyToOrigin(request, url) {
  // Der Origin-Server erwartet /api, /health, /ws etc. OHNE das /office-
  // Praefix (dessen nginx hat keine "/office"-Location, siehe
  // deploy/nginx/reverse-proxy.conf im ProjectOps-Repo - nur "/api/",
  // "/health", "/ws" und "/"). Praefix wird deshalb beim Weiterleiten
  // abgeschnitten, genau wie es vorher schon die Vercel-Rewrite-Regel tat
  // ("/office/:path*" -> "https://ops-origin.bayar-solutions.de/:path*",
  // KEIN "/office" im Ziel). Der Besucher sieht in seiner eigenen URL-Leiste
  // weiterhin "/office/...", das betrifft nur die interne Weiterleitung.
  //
  // Echt getestet (nicht nur angenommen): ein Asset-Request mit
  // beibehaltenem Praefix (/office/assets/x.js) bekam vom Origin
  // faelschlich die index.html zurueck (SPA-Fallback-Kollision) statt der
  // echten JS-Datei - erst ohne Praefix kam der richtige Content-Type.
  const strippedPath = url.pathname === "/office" ? "/" : url.pathname.slice("/office".length);
  const targetUrl = new URL(strippedPath + url.search, `https://${ORIGIN_HOST}`);

  // Host-Header MUSS explizit ueberschrieben werden: ohne das wuerde der
  // ORIGINALE Host-Header ("bayar-solutions.de", der Domain, unter der der
  // Besucher tatsaechlich unterwegs ist) unveraendert an den Origin-Server
  // durchgereicht - dessen nginx kennt aber nur den server_name
  // "ops-origin.bayar-solutions.de" und wuerde die Anfrage sonst ablehnen/
  // falsch zuordnen.
  const headers = new Headers(request.headers);
  headers.set("Host", ORIGIN_HOST);
  headers.set("X-Forwarded-Host", url.hostname);
  headers.set("X-Forwarded-Proto", "https");

  const init = {
    method: request.method,
    headers,
    // "manual" statt des Fetch-Standardverhaltens (automatisches Folgen) -
    // eine Weiterleitung vom Origin-Server soll unveraendert beim Browser
    // des Besuchers ankommen (z.B. fuer Login-Redirects), nicht vom Worker
    // selbst aufgeloest werden.
    redirect: "manual",
  };

  // GET/HEAD duerfen in der Fetch-API keinen Body haben.
  if (request.method !== "GET" && request.method !== "HEAD") {
    init.body = request.body;
  }

  // Funktioniert unveraendert auch fuer WebSocket-Upgrades (ProjectOps
  // nutzt /office/ws fuer Realtime-Updates): fetch() gegen eine
  // Upgrade:-websocket-Anfrage liefert eine Response mit gesetztem
  // .webSocket-Feld zurueck, das beim direkten Durchreichen automatisch an
  // den Browser des Besuchers weitergegeben wird.
  return fetch(targetUrl.toString(), init);
}

// Nimmt die POST-Anfragen des mehrstufigen Anfrage-Formulars entgegen
// (src/components/RequestForm.jsx -> MultiStepForm.jsx) und verschickt sie
// per Brevo-API als E-Mail. Brevo braucht dafuer env.BREVO_API_KEY (als
// Cloudflare-Secret gesetzt, siehe .dev.vars.example fuer lokale Tests).
async function handleKontaktRequest(request, env) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }

  // Honeypot: ein echter Besucher sieht und befuellt dieses Feld nie (siehe
  // MultiStepForm.jsx). Nicht-leer heisst praktisch sicher Bot - die Antwort
  // sieht fuer den Bot nach Erfolg aus, es wird aber nichts verschickt.
  if (payload.nickname) {
    return Response.json({ ok: true });
  }

  // Zeitfalle: schneller als 3 Sekunden fuer sechs Formularschritte ist fuer
  // einen Menschen praktisch unmoeglich - typischerweise ein Bot, der das
  // Formular ohne echte Interaktion direkt absendet.
  if (typeof payload.startedAt === "number" && Date.now() - payload.startedAt < 3000) {
    return Response.json({ ok: true });
  }

  const errors = validateKontaktPayload(payload);
  if (errors.length > 0) {
    return Response.json({ ok: false, errors }, { status: 400 });
  }

  const emailPayload = {
    sender: { name: KONTAKT_SENDER_NAME, email: KONTAKT_SENDER_EMAIL },
    to: [{ email: KONTAKT_RECIPIENT_EMAIL }],
    subject: buildKontaktSubject(payload),
    ...buildKontaktBody(payload),
  };
  if (payload.contact === "email" && payload.email) {
    emailPayload.replyTo = { email: payload.email, name: payload.name || undefined };
  }

  const brevoRes = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "api-key": env.BREVO_API_KEY,
    },
    body: JSON.stringify(emailPayload),
  });

  if (!brevoRes.ok) {
    return Response.json({ ok: false }, { status: 502 });
  }

  return Response.json({ ok: true });
}

function validateKontaktPayload(payload) {
  const errors = [];
  if (!Array.isArray(payload.need) || payload.need.length === 0) errors.push("need");
  if (!payload.industry) errors.push("industry");
  if (!payload.hasWebsite) errors.push("hasWebsite");
  if (!payload.timeline) errors.push("timeline");
  if (!payload.contact) errors.push("contact");
  if (!payload.name || !String(payload.name).trim()) errors.push("name");
  if (payload.privacy !== true) errors.push("privacy");

  if (payload.contact === "email") {
    if (!payload.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) errors.push("email");
  } else if (payload.contact === "call" || payload.contact === "whatsapp") {
    const digits = String(payload.phone || "").replace(/[^0-9]/g, "");
    if (digits.length < 6) errors.push("phone");
  }

  return errors;
}

function buildKontaktSubject(payload) {
  const parts = [...(payload.needLabels || []), payload.industryLabel].filter(Boolean);
  return parts.length > 0 ? `Neue Anfrage: ${parts.join(", ")}` : "Neue Anfrage";
}

function buildKontaktBody(payload) {
  const rows = [
    ["Braucht", (payload.needLabels || []).join(", ") || "–"],
    ["Branche", payload.industryLabel || "–"],
    ["Webseite vorhanden", payload.hasWebsiteLabel || "–"],
    ["Aktuelle Webseite", payload.websiteUrl || "–"],
    ["Zeitrahmen", payload.timelineLabel || "–"],
    ["Kontaktwunsch", payload.contactLabel || "–"],
    ["Name", payload.name || "–"],
    ["Telefon", payload.phone || "–"],
    ["E-Mail", payload.email || "–"],
    ["Notiz", payload.note || "–"],
  ];

  const textContent = rows.map(([label, value]) => `${label}: ${value}`).join("\n");

  // Ein vollstaendiges, einfaches HTML-Dokument statt einer nackten <table> -
  // weniger "nur ein Fragment"-Eindruck fuer Spamfilter, und nebenbei auch
  // einfach lesbarer in echten Mail-Clients.
  const htmlContent = `<!doctype html>
<html lang="de">
  <head><meta charset="utf-8" /></head>
  <body style="margin:0;padding:0;background:#F7F9F9;font-family:Arial,Helvetica,sans-serif;">
    <div style="max-width:560px;margin:0 auto;padding:24px;">
      <h2 style="margin:0 0 16px;color:#0C1117;">Neue Anfrage über bayar-solutions.de</h2>
      <table cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse;background:#ffffff;border:1px solid #E5E7EB;border-radius:8px;overflow:hidden;">
        ${rows
          .map(
            ([label, value], i) =>
              `<tr style="background:${i % 2 === 0 ? "#ffffff" : "#F7F9F9"};">` +
              `<td style="padding:10px 16px;font-weight:bold;color:#0C1117;white-space:nowrap;vertical-align:top;">${escapeHtml(label)}</td>` +
              `<td style="padding:10px 16px;color:#0C1117;">${escapeHtml(String(value))}</td></tr>`,
          )
          .join("")}
      </table>
      <p style="margin:20px 0 0;color:#4B5563;font-size:13px;">
        Automatisch versendet vom Anfrage-Formular auf bayar-solutions.de.
      </p>
    </div>
  </body>
</html>`;

  return { textContent, htmlContent };
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
