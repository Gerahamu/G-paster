import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test, type TestContext } from "node:test";
import { OcrIndex } from "./ocr-index";

async function eventually(check: () => Promise<void>) {
  const deadline = Date.now() + 4000;
  for (;;) {
    try { return await check(); }
    catch (error) {
      if (Date.now() >= deadline) throw error;
      await new Promise(resolve => setTimeout(resolve, 25));
    }
  }
}

async function fixture(t: TestContext) {
  const dir = await mkdtemp(join(tmpdir(), "gpaster-ocr-"));
  const file = join(dir, "index.json");
  const helper = join(dir, "worker");
  const index = new OcrIndex(file, helper, () => {});
  t.after(async () => {
    index.close();
    await rm(dir, { recursive: true, force: true });
  });
  return { file, helper, index };
}

test("deleting an image removes its OCR text on disk and retains the phrase with the same ID", async t => {
  const { file, index } = await fixture(t);
  const retained = { "phrase:one": "synthetic phrase" };
  await writeFile(file, JSON.stringify({ ...retained, "image:one": "synthetic image" }));
  await index.load();
  index.reconcile([{ key: "phrase:one", path: "one.png" }]);
  assert.deepEqual(index.snapshot(), retained);
  await eventually(async () => assert.deepEqual(JSON.parse(await readFile(file, "utf8")), retained));
});

test("a transient worker failure does not leave an image unsearchable until restart",
  { skip: process.platform !== "darwin" }, async t => {
    const { file, helper, index } = await fixture(t);
    await writeFile(helper, `#!/bin/sh
read -r request
if mkdir "$0.first" 2>/dev/null; then exit 1; fi
echo '{"text":"synthetic result"}'
`, { mode: 0o700 });
    index.reconcile([{ key: "image:one", path: "one.png" }]);
    await eventually(async () => assert.equal(JSON.parse(await readFile(file, "utf8"))["image:one"], "synthetic result"));
  });

test("a broken image yields to fresh work and stops after two attempts",
  { skip: process.platform !== "darwin" }, async t => {
    const { helper, index } = await fixture(t);
    await writeFile(helper, `#!/bin/sh
while read -r request; do
  case "$request" in
    *bad.png*) echo bad >> "$0.log"; exit 1 ;;
    *) echo good >> "$0.log"; echo '{"text":"ok"}' ;;
  esac
done
`, { mode: 0o700 });
    index.reconcile([{ key: "image:a", path: "bad.png" }, { key: "image:b", path: "good.png" }]);
    const attempts = () => readFile(helper + ".log", "utf8");
    await eventually(async () => assert.equal(await attempts(), "bad\ngood\nbad\n"));
    await new Promise(resolve => setTimeout(resolve, 550));
    assert.equal(await attempts(), "bad\ngood\nbad\n");
    assert.deepEqual(index.snapshot(), { "image:b": "ok" });
  });
