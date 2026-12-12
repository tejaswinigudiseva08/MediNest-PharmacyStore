import test from "node:test";
import assert from "node:assert/strict";
import { computePricing, pointsSummary, tierFor } from "../src/lib/pricing.js";
import { hashPassword, makeSalt, verifyAdmin } from "../src/lib/auth.js";

const items = (price, quantity) => [{ product: { price }, quantity }];

test("FIRST25 gives 25% capped at ₹150 on a first order", () => {
  const result = computePricing({ items: items(1000, 1), couponCode: "first25", isFirstOrder: true });
  assert.equal(result.couponDiscount, 150);
  assert.equal(result.total, 850);
});

test("FIRST25 is rejected on later orders", () => {
  const result = computePricing({ items: items(200, 1), couponCode: "FIRST25", isFirstOrder: false });
  assert.match(result.couponError, /first order/);
  assert.equal(result.couponDiscount, 0);
});

test("delivery is charged under ₹499 and free above, and for Platinum", () => {
  assert.equal(computePricing({ items: items(100, 1) }).delivery, 49);
  assert.equal(computePricing({ items: items(500, 1) }).delivery, 0);
  assert.equal(computePricing({ items: items(100, 1), tierName: "Platinum" }).delivery, 0);
});

test("points redeem in blocks and never exceed 20% of the bill", () => {
  const result = computePricing({ items: items(500, 1), usePoints: true, availablePoints: 10000 });
  assert.equal(result.pointsDiscount, 100);
  assert.equal(result.pointsUsed, 200);
});

test("points summary and tiers", () => {
  assert.deepEqual(pointsSummary([{ pointsEarned: 600 }, { pointsEarned: 20, pointsUsed: 100 }]), { earned: 620, used: 100, balance: 520 });
  assert.equal(tierFor(620).name, "Gold");
});

test("password hashes are salted and verifiable; admin check works", async () => {
  const [saltA, saltB] = [makeSalt(), makeSalt()];
  assert.notEqual(await hashPassword("secret1", saltA), await hashPassword("secret1", saltB));
  assert.equal(await hashPassword("secret1", saltA), await hashPassword("secret1", saltA));
  assert.equal(await verifyAdmin("admin@medinest.com", "admin123"), true);
  assert.equal(await verifyAdmin("someone@admin.com", "admin123"), true);
  assert.equal(await verifyAdmin("admin@medinest.com", "wrong"), false);
  assert.equal(await verifyAdmin("user@gmail.com", "admin123"), false);
});
