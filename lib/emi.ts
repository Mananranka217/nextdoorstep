export function emiFor(principal: number, annualRate: number, years: number) {
  const r = annualRate / 1200;
  const n = years * 12;
  if (r === 0) return principal / n;
  const f = (1 + r) ** n;
  return (principal * r * f) / (f - 1);
}

/** Smallest down payment (in 5% steps) under RBI loan-to-value caps: 90% up to ₹30 L, 80% up to ₹75 L, 75% above. */
export function minDownPct(price: number) {
  const maxLoan = Math.max(Math.min(price * 0.9, 3_000_000), Math.min(price * 0.8, 7_500_000), price * 0.75);
  return Math.ceil(((1 - maxLoan / price) * 100) / 5 - 1e-9) * 5;
}
