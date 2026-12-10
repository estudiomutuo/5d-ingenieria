import { z } from "zod";

const optionalText = (max: number) => z.string().trim().max(max).optional().default("");

// Se valida en el servidor: el navegador solo da pistas (required, maxLength)
export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(200),
  phone: optionalText(40),
  company: optionalText(100),
  service: optionalText(60),
  message: z.string().trim().min(10).max(5000),
});

export type ContactData = z.infer<typeof contactSchema>;
