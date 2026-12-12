export function formatINR(value) {
  const n = Number(value || 0)
  return `₹${n.toLocaleString('en-IN')}`
}

export function calcDiscountPercent(mrp, price) {
  if (!mrp || mrp <= price) return 0
  return Math.round(((mrp - price) / mrp) * 100)
}
