import { test } from "node:test";
import assert from "node:assert/strict";
import { createSeed } from "../src/data/seed";
import {
  publicDesigns,
  visibleEnquiries,
  deleteCategory,
} from "../src/lib/model";
test("marketplace only includes approved designs and studios, active categories", () => {
  const s = createSeed();
  assert.equal(publicDesigns(s).length, 70);
  s.vendors[1].status = "suspended";
  assert.equal(publicDesigns(s).length, 63);
  s.vendors[1].status = "approved";
  assert.equal(publicDesigns(s).length, 70);
  s.designs[0].status = "pending";
  assert.equal(publicDesigns(s).length, 69);
  s.categories[0].active = false;
  assert.equal(publicDesigns(s).length, 65);
});
test("pending vendor and pending design approval compose correctly", () => {
  const s = createSeed();
  s.vendors[0].status = "pending";
  s.designs[0].status = "pending";
  assert(!publicDesigns(s).some((d) => d.id === "d1"));
  s.designs[0].status = "approved";
  assert(!publicDesigns(s).some((d) => d.id === "d1"));
  s.vendors[0].status = "approved";
  assert(publicDesigns(s).some((d) => d.id === "d1"));
});
test("inboxes are scoped to a customer or studio", () => {
  const s = createSeed();
  assert(visibleEnquiries(s, "vendor", "v2").every((e) => e.vendorId === "v2"));
  assert(
    visibleEnquiries(s, "customer", "c1").every((e) => e.customerId === "c1"),
  );
  assert.equal(visibleEnquiries(s, "admin", "admin").length, 25);
});
test("category with listings cannot be deleted", () => {
  const s = createSeed();
  assert.throws(() => deleteCategory(s, "kitchen"), /Reassign/);
  s.categories.push({
    id: "empty",
    name: "Empty",
    image: "",
    description: "",
    active: true,
    order: 99,
  });
  assert(!deleteCategory(s, "empty").categories.some((c) => c.id === "empty"));
});
test("seed relationships and discovery contents are complete", () => {
  const s = createSeed();
  assert.equal(s.vendors.length, 10);
  assert.equal(s.customers.length, 15);
  assert.equal(s.enquiries.length, 25);
  assert(s.designs.filter((d) => d.featured).length >= 10);
  assert(s.enquiries.filter((e) => e.messages.length > 0).length >= 10);
  for (const d of s.designs) {
    assert(s.vendors.some((v) => v.id === d.vendorId));
    assert(s.categories.some((c) => c.id === d.categoryId));
  }
  for (const c of s.categories) {
    assert(s.designs.filter((d) => d.categoryId === c.id).length >= 4);
    assert(
      new Set(
        s.designs.filter((d) => d.categoryId === c.id).map((d) => d.vendorId),
      ).size > 1,
    );
  }
});
