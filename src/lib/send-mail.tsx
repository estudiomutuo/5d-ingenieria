import "server-only";
import { Resend } from "resend";
import ContactNotificationEmail from "../emails/ContactNotificationEmail";
import type { ContactData } from "./contact-schema";

function requireEnv(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Falta la variable de entorno ${name}`);
  return value;
}

export async function sendContactMail(data: ContactData) {
  const resend = new Resend(requireEnv("RESEND_API_KEY"));
  const { error } = await resend.emails.send({
    from: requireEnv("CONTACT_FROM_EMAIL"),
    to: requireEnv("CONTACT_TO_EMAIL"),
    replyTo: data.email,
    subject: `Consulta web: ${data.name}`,
    react: <ContactNotificationEmail {...data} />,
    // versión en texto plano para clientes que no muestran HTML
    text: [
      `Nombre: ${data.name}`,
      `Email: ${data.email}`,
      `Teléfono: ${data.phone || "-"}`,
      `Empresa: ${data.company || "-"}`,
      `Servicio: ${data.service || "-"}`,
      "",
      data.message,
    ].join("\n"),
  });
  if (error) throw new Error(`Resend: ${error.message}`);
}
