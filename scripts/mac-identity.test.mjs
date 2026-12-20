import { test } from "node:test";
import assert from "node:assert/strict";
import { verifyIdentity, previousRequirement } from "./mac-identity.mjs";

test("release signing checks both the bundle identifier and full team ID", () => {
  const details = "Identifier=com.gpaster.desktop\nTeamIdentifier=0123456789\n";
  verifyIdentity(details, "0123456789");
  assert.throws(() => verifyIdentity(details.replace("desktop", "desktop.beta"), "0123456789"));
  assert.throws(() => verifyIdentity(details, "ABCDE12345"));
  assert.throws(() => verifyIdentity(details, "01234"));
});

test("the complete previous requirement is retained, including ad hoc hashes", () => {
  for (const req of ['cdhash H"abcd"', 'identifier "com.gpaster.desktop" and anchor apple generic']) {
    assert.equal(previousRequirement("Executable=/tmp/a\ndesignated => " + req + "\n"), req);
  }
  assert.equal(previousRequirement('# designated => cdhash H"abcd"\nExecutable=/tmp/a'), 'cdhash H"abcd"');
  assert.throws(() => previousRequirement("no requirement"));
});
