/** Format a numeric amount as GHS currency. */
export function formatGhs(amount: number): string {
  return `GHS ${amount.toFixed(2)}`;
}

/** Format a Ghanaian phone number into +233 XX XXX XXXX. */
export function formatPhoneNumber(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('233') && digits.length === 12) {
    return `+${digits.slice(0, 3)} ${digits.slice(3, 5)} ${digits.slice(5, 8)} ${digits.slice(8)}`;
  }
  return phone;
}

/** Convert a 0–1 decimal rate to a readable percentage string. */
export function formatCompletionRate(rate: number): string {
  return `${Math.round(rate * 100)}%`;
}
