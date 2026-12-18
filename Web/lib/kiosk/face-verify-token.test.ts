import assert from "node:assert/strict";
import {
  consumeFaceVerifyToken,
  consumePinVerifyToken,
  issueFaceVerifyToken,
  issuePinVerifyToken,
} from "./face-verify-token";

process.env.FACE_VERIFY_TOKEN_SECRET ??= "test-secret-for-proof-tokens";

const expected = {
  employeeId: "emp-1",
  tabletId: "tab-1",
  companyId: "co-1",
};

// PIN token accepted for the same employee/tablet/company.
{
  const token = issuePinVerifyToken(expected);
  assert.equal(consumePinVerifyToken(token, expected), true);
}

// PIN token rejected for another employee.
{
  const token = issuePinVerifyToken(expected);
  assert.equal(
    consumePinVerifyToken(token, { ...expected, employeeId: "emp-2" }),
    false
  );
}

// PIN token rejected for another tablet.
{
  const token = issuePinVerifyToken(expected);
  assert.equal(
    consumePinVerifyToken(token, { ...expected, tabletId: "tab-2" }),
    false
  );
}

// Face token must not work as PIN proof, and PIN token must not work as face proof.
{
  const faceToken = issueFaceVerifyToken({ ...expected, score: 0.82 });
  const pinToken = issuePinVerifyToken(expected);
  assert.equal(consumePinVerifyToken(faceToken, expected), false);
  assert.equal(consumeFaceVerifyToken(pinToken, expected), null);
}

// Face token still returns its score.
{
  const token = issueFaceVerifyToken({ ...expected, score: 0.8123 });
  assert.deepEqual(consumeFaceVerifyToken(token, expected), { score: 0.8123 });
}

// Tampered token rejected.
{
  const token = issuePinVerifyToken(expected);
  const [body, sig] = token.split(".");
  const tampered = `${body}x.${sig}`;
  assert.equal(consumePinVerifyToken(tampered, expected), false);
}

// Garbage input rejected.
assert.equal(consumePinVerifyToken("not-a-token", expected), false);

console.log("face-verify-token tests passed");
