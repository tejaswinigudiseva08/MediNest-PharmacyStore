export const FREE_DELIVERY_ABOVE = 499;
export const DELIVERY_FEE = 49;
export const POINTS_PER_RUPEES = 10; // 1 point for every ₹10 paid
export const POINTS_BLOCK = 10; // redeem in blocks of 10 points...
export const POINTS_BLOCK_VALUE = 5; // ...worth ₹5

export const COUPONS = {
  FIRST25: { label: "25% off your first order (max ₹150)", percent: 25, max: 150, firstOrderOnly: true },
  HEALTH10: { label: "10% off orders above ₹500 (max ₹100)", percent: 10, max: 100, minSubtotal: 500 },
};

export const TIERS = [
  { name: "Silver", from: 0, perk: "Earn 1 point per ₹10" },
  { name: "Gold", from: 500, perk: "Priority pharmacist chat" },
  { name: "Platinum", from: 1500, perk: "Free delivery on every order" },
];

export function tierFor(lifetimePoints) {
  return [...TIERS].reverse().find((tier) => lifetimePoints >= tier.from) || TIERS[0];
}

export function pointsSummary(orders) {
  const earned = orders.reduce((sum, order) => sum + (order.pointsEarned || 0), 0);
  const used = orders.reduce((sum, order) => sum + (order.pointsUsed || 0), 0);
  return { earned, used, balance: Math.max(0, earned - used) };
}

export function computePricing({ items, couponCode = "", usePoints = false, availablePoints = 0, isFirstOrder = false, tierName = "Silver" }) {
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  let couponDiscount = 0;
  let couponError = "";
  const code = couponCode.trim().toUpperCase();

  if (code) {
    const coupon = COUPONS[code];
    if (!coupon) couponError = "This coupon code is not valid.";
    else if (coupon.firstOrderOnly && !isFirstOrder) couponError = "FIRST25 is only valid on your first order.";
    else if (coupon.minSubtotal && subtotal < coupon.minSubtotal) couponError = `Add items worth ₹${coupon.minSubtotal} to use ${code}.`;
    else couponDiscount = Math.min(Math.round((subtotal * coupon.percent) / 100), coupon.max);
  }

  const afterCoupon = subtotal - couponDiscount;
  let pointsUsed = 0;
  let pointsDiscount = 0;
  if (usePoints && availablePoints >= POINTS_BLOCK) {
    const maxDiscount = Math.floor(afterCoupon * 0.2); // points can cover at most 20%
    const blocks = Math.min(Math.floor(availablePoints / POINTS_BLOCK), Math.floor(maxDiscount / POINTS_BLOCK_VALUE));
    pointsUsed = blocks * POINTS_BLOCK;
    pointsDiscount = blocks * POINTS_BLOCK_VALUE;
  }

  const payable = afterCoupon - pointsDiscount;
  const freeDelivery = tierName === "Platinum" || subtotal >= FREE_DELIVERY_ABOVE || subtotal === 0;
  const delivery = freeDelivery ? 0 : DELIVERY_FEE;
  const total = payable + delivery;
  const pointsEarned = Math.floor(payable / POINTS_PER_RUPEES);

  return { subtotal, couponDiscount, couponError, pointsUsed, pointsDiscount, delivery, total, pointsEarned };
}
