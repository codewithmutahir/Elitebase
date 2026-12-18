import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Short-lived server-signed proofs for clock-action.
 * - "face": issued by verify-face after a successful face match.
 * - "pin":  issued by get-employee after a successful PIN match (fallback when
 *           the face service is down).
 * A token of one kind is never accepted as the other.
 */
export type VerifyProofKind = "face" | "pin";

const TOKEN_TTL_MS: Record<VerifyProofKind, number> = {
  face: 2 * 60 * 1000,
  // Longer so the PIN can still be used through face enrollment screens.
  pin: 5 * 60 * 1000,
};

type ProofPayload = {
  kind: VerifyProofKind;
  employeeId: string;
  tabletId: string;
  companyId: string;
  score: number;
  exp: number;
};

function signingSecret() {
  const secret =
    process.env.FACE_VERIFY_TOKEN_SECRET?.trim() ||
    process.env.BETTER_AUTH_SECRET?.trim();
  if (!secret) {
    throw new Error("FACE_VERIFY_TOKEN_SECRET or BETTER_AUTH_SECRET is required");
  }
  return secret;
}

function b64url(input: Buffer | string) {
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(input, "utf8");
  return buf
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function fromB64url(value: string) {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/");
  const pad = padded.length % 4 === 0 ? "" : "=".repeat(4 - (padded.length % 4));
  return Buffer.from(padded + pad, "base64");
}

function issueProof(
  kind: VerifyProofKind,
  input: { employeeId: string; tabletId: string; companyId: string; score: number }
): string {
  const payload: ProofPayload = {
    kind,
    employeeId: input.employeeId,
    tabletId: input.tabletId,
    companyId: input.companyId,
    score: input.score,
    exp: Date.now() + TOKEN_TTL_MS[kind],
  };
  const body = b64url(JSON.stringify(payload));
  const sig = b64url(
    createHmac("sha256", signingSecret()).update(body).digest()
  );
  return `${body}.${sig}`;
}

function consumeProof(
  token: string,
  kind: VerifyProofKind,
  expected: { employeeId: string; tabletId: string; companyId: string }
): { score: number } | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [body, sig] = parts;
  if (!body || !sig) return null;

  let expectedSig: Buffer;
  try {
    expectedSig = createHmac("sha256", signingSecret()).update(body).digest();
  } catch {
    return null;
  }

  const givenSig = fromB64url(sig);
  if (
    givenSig.length !== expectedSig.length ||
    !timingSafeEqual(givenSig, expectedSig)
  ) {
    return null;
  }

  let payload: ProofPayload;
  try {
    payload = JSON.parse(fromB64url(body).toString("utf8")) as ProofPayload;
  } catch {
    return null;
  }

  if (
    !payload ||
    payload.kind !== kind ||
    typeof payload.exp !== "number" ||
    payload.exp < Date.now() ||
    payload.employeeId !== expected.employeeId ||
    payload.tabletId !== expected.tabletId ||
    payload.companyId !== expected.companyId ||
    typeof payload.score !== "number" ||
    Number.isNaN(payload.score)
  ) {
    return null;
  }

  return { score: payload.score };
}

/** Issue a short-lived proof after server-side face verify succeeds. */
export function issueFaceVerifyToken(input: {
  employeeId: string;
  tabletId: string;
  companyId: string;
  score: number;
}): string {
  return issueProof("face", input);
}

/** Validate face proof for clock-action; returns server score or null. */
export function consumeFaceVerifyToken(
  token: string,
  expected: { employeeId: string; tabletId: string; companyId: string }
): { score: number } | null {
  return consumeProof(token, "face", expected);
}

/** Issue a short-lived proof after a PIN match (PIN fallback). */
export function issuePinVerifyToken(input: {
  employeeId: string;
  tabletId: string;
  companyId: string;
}): string {
  return issueProof("pin", { ...input, score: 0 });
}

/** Validate PIN proof for clock-action. */
export function consumePinVerifyToken(
  token: string,
  expected: { employeeId: string; tabletId: string; companyId: string }
): boolean {
  return consumeProof(token, "pin", expected) !== null;
}
