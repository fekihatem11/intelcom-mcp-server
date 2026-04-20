import type { TrackingApiResponse } from "./types.js";

const API_BASE = "https://intelcom.ca/cfworker/v3/tracking";
const TIMEOUT_MS = 10_000;

export async function fetchTracking(trackingId: string): Promise<TrackingApiResponse> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(
      `${API_BASE}/${encodeURIComponent(trackingId)}`,
      {
        signal: controller.signal,
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; IntelcomMCP/1.0)",
        },
      }
    );
    clearTimeout(timeout);

    // ERR-03: Cloudflare challenge pages return HTML, not JSON
    const contentType = response.headers.get("content-type") ?? "";
    if (!contentType.includes("application/json")) {
      throw new Error("CF_HTML: Received non-JSON response from Intelcom API (possible Cloudflare challenge page). Try again in a few minutes.");
    }

    const data = (await response.json()) as TrackingApiResponse;
    return data;
  } catch (err) {
    clearTimeout(timeout);

    // ERR-02: Timeout
    if (err instanceof Error && err.name === "AbortError") {
      throw new Error("TIMEOUT: Intelcom API did not respond within 10 seconds. The service may be temporarily slow — try again.");
    }

    // ERR-03: Already handled above (CF_HTML prefix)
    if (err instanceof Error && err.message.startsWith("CF_HTML:")) {
      throw err;
    }

    // ERR-04: Network errors (DNS failure, connection refused, etc.)
    if (err instanceof TypeError) {
      throw new Error(`NETWORK: Unable to reach Intelcom API — ${err.message}. Check your internet connection.`);
    }

    // Unknown errors — re-throw with prefix for caller identification
    throw new Error(`API_ERROR: Unexpected error contacting Intelcom API — ${err instanceof Error ? err.message : String(err)}`);
  }
}
