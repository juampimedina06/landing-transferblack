export type MobilePlatform = 'android' | 'ios' | 'other';

/**
 * Que celular abre la pagina, para destacar la tienda que le corresponde.
 * El iPad con iPadOS se presenta como Mac: se lo reconoce por la pantalla tactil.
 */
export function detectMobilePlatform(userAgent: string, maxTouchPoints = 0): MobilePlatform {
  if (/android/i.test(userAgent)) return 'android';
  if (/iphone|ipad|ipod/i.test(userAgent)) return 'ios';
  if (/macintosh/i.test(userAgent) && maxTouchPoints > 1) return 'ios';
  return 'other';
}
