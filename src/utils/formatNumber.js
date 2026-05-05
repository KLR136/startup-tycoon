export function formatNumber(value) {
  if (value < 1000) return value.toString()
  if (value < 1_000_000) return (value / 1000).toFixed(1) + 'K'
  if (value < 1_000_000_000) return (value / 1_000_000).toFixed(1) + 'M'
  return (value / 1_000_000_000).toFixed(1) + 'B'
}