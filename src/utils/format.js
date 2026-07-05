/** Formats a numeric/string price into Indian Rupee currency, e.g. ₹8,531 */
export function formatPrice(price) {
  const num = Number(price);
  if (Number.isNaN(num)) return '—';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
}

/** Formats a rating to a single decimal, e.g. 4.5 */
export function formatRating(rating) {
  const num = Number(rating);
  if (Number.isNaN(num)) return '—';
  return num.toFixed(1);
}

/** Truncates text to a max length, preserving whole words. */
export function truncate(text = '', maxLength = 120) {
  if (text.length <= maxLength) return text;
  const trimmed = text.slice(0, maxLength);
  return trimmed.slice(0, trimmed.lastIndexOf(' ')) + '…';
}
