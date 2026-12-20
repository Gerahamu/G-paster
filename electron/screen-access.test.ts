import assert from "node:assert/strict";
import { test } from "node:test";
import { accessGuide, PermissionNotices, readAccess, signingSummary, ScreenAccessError, withScreenAccess, type ScreenAccess } from "./screen-access";

for (const status of ["denied", "restricted"] as const) {
  test(status + " prevents any screen acquisition", async () => {
    let calls = 0;
    await assert.rejects(withScreenAccess(() => status, async () => ++calls),
      error => error instanceof ScreenAccessError && error.status === status);
    assert.equal(calls, 0);
  });
}

test("a first-use request can succeed without a second capture", async () => {
  let calls = 0;
  assert.equal(await withScreenAccess(() => "not-determined", async () => ++calls), 1);
  assert.equal(calls, 1);
});

test("a refusal during acquisition is reported using the updated permission", async () => {
  let status: ScreenAccess = "not-determined";
  await assert.rejects(withScreenAccess(() => status, async () => {
    status = "denied";
    throw new Error("no sources");
  }), error => error instanceof ScreenAccessError && error.status === "denied");
});

test("an unresolved system prompt stays distinct from denial", async () => {
  await assert.rejects(withScreenAccess(() => "not-determined", async () => { throw Error(); }),
    error => error instanceof ScreenAccessError && error.status === "not-determined");
});

test("a failed status query is not a denial and a successful capture still works", async () => {
  const unavailable = (): never => { throw Error(); };
  assert.equal(readAccess(unavailable), "unknown");
  assert.equal(await withScreenAccess(unavailable, async () => "image"), "image");
});

test("a capture error is preserved when access is allowed or unclear", async () => {
  const fault = new Error("display disconnected");
  for (const status of ["granted", "unknown"] as const) {
    await assert.rejects(withScreenAccess(() => status, async () => { throw fault; }), error => error === fault);
  }
});

test("repeated denials are quiet but never suppress checking a new grant", async () => {
  const notices = new PermissionNotices();
  assert.equal(notices.shouldShow("denied", 0), true);
  assert.equal(notices.shouldShow("denied", 29999), false);
  assert.equal(notices.shouldShow("denied", 30000), true);
  assert.equal(notices.shouldShow("restricted", 30001), true);
  assert.equal(await withScreenAccess(() => "granted", async () => "ready"), "ready");
  notices.reset();
  assert.equal(notices.shouldShow("restricted", 30002), true);
});

test("only denial suggests removing the stale entry, in either language", () => {
  for (const lang of ["zh", "en"] as const) {
    assert.match(accessGuide("denied", lang).detail, /仅移除 G-paster|Remove only G-paster/);
    assert.match(accessGuide("restricted", lang).detail, /管理员|administrator/);
    for (const status of ["unknown", "granted", "not-determined", "restricted"] as const) {
      assert.doesNotMatch(accessGuide(status, lang).detail, /移除|Remove|tccutil/);
    }
  }
});

test("signing diagnostics display a short identity and omit unrelated details", () => {
  const hash = "1234567890abcdef1234567890abcdef12345678";
  const details = "Executable=/private/example\nSignature=adhoc\nCDHash=" + hash;
  assert.equal(signingSummary(details, "zh"), "临时签名 · CDHash 1234567890ab");
  assert.equal(signingSummary("TeamIdentifier=ABCDE12345", "en"), "Team ABCDE12345");
  assert.equal(signingSummary("unavailable", "en"), "");
});
