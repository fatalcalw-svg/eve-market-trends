export function formatNumber(n: number | undefined) {
  if (n === undefined || n === null) return "-";
  return n.toLocaleString();
}
