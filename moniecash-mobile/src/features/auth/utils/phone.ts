/**
 * Nettoie une saisie utilisateur pour ne garder que les 9 chiffres camerounais.
 */
export function stripPhoneDigits(raw: string): string {
  return raw.replace(/\D/g, '').slice(0, 9);
}

/**
 * Formate 9 chiffres camerounais en "699 12 34 56".
 */
export function formatCameroonPhone(digits: string): string {
  const clean = stripPhoneDigits(digits);
  const parts = [
    clean.slice(0, 3),
    clean.slice(3, 5),
    clean.slice(5, 7),
    clean.slice(7, 9),
  ].filter(Boolean);
  return parts.join(' ');
}

/**
 * Vérifie qu'il s'agit d'un numéro mobile camerounais valide (9 chiffres, commence par 6).
 */
export function isValidCameroonMobile(digits: string): boolean {
  const clean = stripPhoneDigits(digits);
  return /^6\d{8}$/.test(clean);
}
