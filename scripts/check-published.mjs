import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const h1 = "The shop looks ready. The homeowner actually calls.";
const email = "owloffersofficial@gmail.com";
const root = process.cwd();

function assertSite(dir) {
  const indexPath = join(dir, "index.html");
  const index = readFileSync(indexPath, "utf8");
  const notFound = readFileSync(join(dir, "404.html"), "utf8");
  assert.equal(notFound, index, `${dir}/404.html should match index.html`);
  assert.ok(index.includes(h1), `${dir}/index.html missing locked headline`);
  assert.ok(index.includes("/owl-offers-door/"), `${dir}/index.html missing base path`);
  assert.ok(existsSync(join(dir, ".nojekyll")), `${dir}/.nojekyll missing`);

  const assetDir = join(dir, "assets");
  const jsFiles = readdirSync(assetDir).filter((name) => name.endsWith(".js"));
  assert.ok(jsFiles.length > 0, `${dir}/assets missing JS`);
  const js = jsFiles.map((name) => readFileSync(join(assetDir, name), "utf8")).join("\n");
  assert.ok(js.includes(h1), `${dir} bundle missing locked headline`);
  assert.ok(js.includes(email), `${dir} bundle missing intake address`);
}

assertSite(join(root, "docs"));
assertSite(root);
console.log("Published files include the locked headline, intake address, and base path.");
