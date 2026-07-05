export function formatPrice(value) {
  const number = Number(value);
  if (Number.isNaN(number)) return value;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(number);
}

export function formatRating(value) {
  const number = Number(value);
  if (Number.isNaN(number)) return value;
  return number.toFixed(1);
}
