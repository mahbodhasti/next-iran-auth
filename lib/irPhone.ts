/**
 * Valid Iranian mobile formats:
 * - 09xxxxxxxxx        (11 digits)
 * - +989xxxxxxxxx      (country code +98, then 9 and 9 digits)
 * - 00989xxxxxxxxx     (00 98 ...)
 */
const re = /^(?:09\d{9}|\+989\d{9}|00989\d{9})$/

export function isValidIranianMobile(input: string): boolean {
  return re.test(input.trim())
}
