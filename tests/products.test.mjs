import test from "node:test";
import assert from "node:assert/strict";
import { discounted, products } from "../lib/products.mjs";

test("every product has a positive price", () => {
  for (const p of products) assert.ok(p.price > 0, p.id);
});

test("discounts round to the rupee", () => {
  assert.equal(discounted(420, 10), 378);
  assert.equal(discounted(690, 15), 587);
});

test("silly discounts are refused", () => {
  assert.throws(() => discounted(420, 95), RangeError);
});
