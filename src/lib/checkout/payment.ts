export function maskCardNumber(cardNumber: string) {
  const digits = cardNumber.replace(/\D/g, "");
  return digits.length >= 12 ? `•••• ${digits.slice(-4)}` : "••••";
}
