import assert from "node:assert/strict";
import test from "node:test";
import { composeIntakeMailto, emptyIntake } from "../app/src/lib/intake.ts";
import { SITE } from "../app/src/lib/site.ts";

test("public copy stays on the locked door", () => {
  assert.equal(SITE.name, "Owl Offers");
  assert.equal(SITE.email, "owloffersofficial@gmail.com");
  assert.equal(SITE.h1, "The shop looks ready. The homeowner actually calls.");
  assert.equal(SITE.canonical, "https://alligator7-hub.github.io/owl-offers-door");
});

test("intake composes a mailto to the studio inbox", () => {
  const href = composeIntakeMailto({
    ...emptyIntake(),
    owner: "Ada",
    shop: "A & B Fence",
    url: "https://example.com/page",
    category: "fence",
    area: "river counties",
    email: "ada@example.com",
    phone: "555-0148",
    blocker: "number is buried",
  });

  const url = new URL(href);
  assert.equal(url.protocol, "mailto:");
  assert.equal(url.pathname, SITE.email);
  assert.equal(url.searchParams.get("subject"), "Public page look — A & B Fence");
  const body = url.searchParams.get("body");
  assert.ok(body);
  assert.match(body, /Owner name: Ada/);
  assert.match(body, /Shop name: A & B Fence/);
  assert.match(body, /Public page URL: https:\/\/example.com\/page/);
  assert.match(body, /Service category: fence/);
  assert.match(body, /Service area: river counties/);
  assert.match(body, /Email: ada@example.com/);
  assert.match(body, /Phone: 555-0148/);
  assert.match(body, /One blocker: number is buried/);
});

test("intake subject falls back when the shop name is blank", () => {
  const url = new URL(composeIntakeMailto(emptyIntake()));
  assert.equal(url.searchParams.get("subject"), "Public page look — shop");
});
