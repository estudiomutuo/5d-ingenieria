"use server";

import { contactSchema } from "./contact-schema";
import { sendContactMail } from "./send-mail";
import { verifyRecaptcha } from "./verify-recaptcha";

export type ContactStatus = "idle" | "success" | "invalid" | "captcha" | "error";

export async function submitContact(_previous: ContactStatus, formData: FormData): Promise<ContactStatus> {
  // honeypot: una persona nunca completa este campo oculto; al bot se le responde "ok" sin enviar nada
  if (formData.get("website")) return "success";

  const parsed = contactSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return "invalid";

  const token = formData.get("g-recaptcha-response");
  if (!(await verifyRecaptcha(typeof token === "string" ? token : ""))) return "captcha";

  try {
    await sendContactMail(parsed.data);
    return "success";
  } catch (error) {
    console.error("[contact] no se pudo enviar el mail", error);
    return "error";
  }
}
