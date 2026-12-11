import { readPayload, sha256, signPayload } from "./secrets";

const HOUR = 60 * 60 * 1000;

/** Ties the token to the current password, so it stops working once the password changes. */
function fingerprint(passwordHash: string | null): string {
  return sha256(`reset:${passwordHash ?? ""}`).slice(0, 24);
}

/** Signed link token for a partner who forgot the password. Valid one hour and only once. */
export function resetToken(partner: { id: string; passwordHash: string | null }): string {
  return signPayload({ role: "partner-reset", p: partner.id, h: fingerprint(partner.passwordHash) }, HOUR);
}

/** The partner id in a reset token, or null when it is forged, expired or not of this kind. */
export function resetTokenPartner(token: string | null | undefined): { id: string; h: string } | null {
  const payload = readPayload(token);
  if (payload?.role !== "partner-reset" || typeof payload.p !== "string" || typeof payload.h !== "string") return null;
  return { id: payload.p, h: payload.h };
}

/** True when the token was made for this partner's current password. */
export function resetTokenMatches(token: { h: string }, passwordHash: string | null): boolean {
  return token.h === fingerprint(passwordHash);
}
