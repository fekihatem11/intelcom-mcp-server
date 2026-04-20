import { z } from "zod";

const trackingIdSchema = z.string()
  .min(10, "Tracking ID too short")
  .max(40, "Tracking ID too long")
  .regex(
    /^[A-Z]{2,6}[0-9]{6,}$/,
    "Invalid tracking ID format — expected letter prefix followed by digits (e.g. CRIN25122616208825)"
  );

export function validateTrackingId(id: string): { valid: true } | { valid: false; error: string } {
  const result = trackingIdSchema.safeParse(id.trim().toUpperCase());
  if (!result.success) {
    return { valid: false, error: result.error.issues[0].message };
  }
  return { valid: true };
}
