import "server-only";

const VERIFY_URL = "https://www.google.com/recaptcha/api/siteverify";

// Confirma con Google que el token del captcha es válido (cada token sirve una sola vez)
export async function verifyRecaptcha(token: string): Promise<boolean> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!token || !secret) return false;

  const response = await fetch(VERIFY_URL, {
    method: "POST",
    body: new URLSearchParams({ secret, response: token }),
  });
  if (!response.ok) return false;
  const result = (await response.json()) as { success?: boolean };
  return result.success === true;
}
