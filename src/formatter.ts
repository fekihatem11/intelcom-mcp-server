import type { TrackingResult, StatusEvent } from "./types.js";

const STATUS_LABELS: Record<number, { en: string; fr: string }> = {
  0:   { en: "Data received",                    fr: "Donnees recues" },
  105: { en: "Received",                          fr: "Recu" },
  106: { en: "Hub station inbound scan",          fr: "Scan entrant au hub" },
  108: { en: "Delivery station inbound scan",     fr: "Scan entrant au depot de livraison" },
  300: { en: "Loaded",                            fr: "Charge" },
  601: { en: "Delivered - No Signature",          fr: "Livre - Sans signature" },
};

function getStatusLabel(event: StatusEvent, lang: "en" | "fr"): string {
  const mapped = STATUS_LABELS[event.status];
  if (mapped) return mapped[lang];
  console.error(`[intelcom-mcp] Unknown status code: ${event.status} — using raw label`);
  return event.label;
}

export function formatEta(etaIso: string | null, lang: "en" | "fr"): string {
  if (!etaIso) return lang === "fr" ? "Heure d'arrivee inconnue" : "ETA unknown";
  const eta = new Date(etaIso);
  const now = new Date();
  const diffMs = eta.getTime() - now.getTime();
  const diffHours = Math.round(diffMs / (1000 * 60 * 60));

  const absolute = eta.toLocaleString(lang === "fr" ? "fr-CA" : "en-CA", {
    weekday: "long", month: "long", day: "numeric",
    hour: "numeric", minute: "2-digit", timeZoneName: "short",
  });

  let relative: string;
  if (diffHours < 0) {
    relative = lang === "fr" ? "deja passe" : "already passed";
  } else if (diffHours < 24) {
    relative = lang === "fr" ? `dans ${diffHours} heure(s)` : `in ${diffHours} hour(s)`;
  } else {
    const days = Math.round(diffHours / 24);
    relative = lang === "fr" ? `dans ${days} jour(s)` : `in ${days} day(s)`;
  }

  return `${absolute} (${relative})`;
}

function formatLocation(event: StatusEvent): string {
  const addr = event.package_location?.address;
  if (!addr?.city) return "";
  return addr.state_province ? `${addr.city}, ${addr.state_province}` : addr.city;
}

function formatEventTime(event: StatusEvent, lang: "en" | "fr"): string {
  const localTime = event.package_location?.address?.event_local_time;
  if (localTime) {
    return new Date(localTime).toLocaleString(lang === "fr" ? "fr-CA" : "en-CA", {
      month: "short", day: "numeric",
      hour: "numeric", minute: "2-digit",
    });
  }
  return new Date(event.timestamp).toLocaleString(lang === "fr" ? "fr-CA" : "en-CA", {
    month: "short", day: "numeric",
    hour: "numeric", minute: "2-digit",
  });
}

export function formatStatus(result: TrackingResult, lang: "en" | "fr"): string {
  const lines: string[] = [];

  lines.push(`Package: ${result.tracking_id}`);

  // RESP-04: Handle empty last_status on new shipments
  const hasStatus = result.last_status && Object.keys(result.last_status).length > 0;
  if (!hasStatus) {
    lines.push(lang === "fr"
      ? "Statut: Donnees d'expedition recues — pas encore au centre de tri"
      : "Status: Shipment data received — not yet at facility");
    lines.push("");
    lines.push(formatEta(result.eta, lang));
    return lines.join("\n");
  }

  const lastEvent = result.last_status as StatusEvent;
  const statusLabel = getStatusLabel(lastEvent, lang);
  lines.push(`Status: ${statusLabel}`);

  // Bilingual short label from labels object (TRACK-04)
  const shortLabel = lastEvent.labels?.shortLabel?.[lang];
  if (shortLabel) {
    lines.push(shortLabel);
  }

  lines.push("");
  lines.push(`ETA: ${formatEta(result.eta, lang)}`);
  lines.push(`Driver: ${result.driver_name || (lang === "fr" ? "Pas encore assigne" : "Not yet assigned")}`);

  const location = formatLocation(lastEvent);
  if (location) {
    lines.push(`Location: ${location}`);
  }

  lines.push(`Delivered: ${lastEvent.isDelivered ? (lang === "fr" ? "Oui" : "Yes") : (lang === "fr" ? "Non" : "No")}`);
  lines.push(`Can reschedule: ${result.can_reschedule ? (lang === "fr" ? "Oui" : "Yes") : (lang === "fr" ? "Non" : "No")}`);

  return lines.join("\n");
}

export function formatHistory(result: TrackingResult, lang: "en" | "fr"): string {
  const lines: string[] = [];

  lines.push(lang === "fr"
    ? `Historique de suivi pour ${result.tracking_id}:`
    : `Tracking history for ${result.tracking_id}:`);
  lines.push("");

  // Filter hidden internal events
  const visibleEvents = result.status_list.filter(e => !e.hidden);

  if (visibleEvents.length === 0) {
    lines.push(lang === "fr"
      ? "Aucun evenement de suivi disponible."
      : "No tracking events available.");
    return lines.join("\n");
  }

  // Show newest first (reverse chronological)
  const sorted = [...visibleEvents].sort((a, b) => b.timestamp - a.timestamp);

  for (const event of sorted) {
    const time = formatEventTime(event, lang);
    const status = getStatusLabel(event, lang);
    const location = formatLocation(event);
    const shortLabel = event.labels?.shortLabel?.[lang] ?? "";

    let line = `${time} — ${status}`;
    if (location) line += ` — ${location}`;
    lines.push(line);
    if (shortLabel) {
      lines.push(`  ${shortLabel}`);
    }
  }

  return lines.join("\n");
}
