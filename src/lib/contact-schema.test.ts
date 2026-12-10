import assert from "node:assert/strict";
import { test } from "node:test";
import { contactSchema } from "./contact-schema.ts";

const valid = { name: "Ana", email: "ana@example.com", message: "Necesito un presupuesto." };

test("acepta una consulta mínima y completa los opcionales", () => {
  const result = contactSchema.parse(valid);
  assert.equal(result.phone, "");
  assert.equal(result.company, "");
});

test("ignora campos extra como el honeypot o el token del captcha", () => {
  const result = contactSchema.parse({ ...valid, website: "spam", "cf-turnstile-response": "x" });
  assert.equal("website" in result, false);
});

test("rechaza email inválido, mensaje corto y textos demasiado largos", () => {
  assert.equal(contactSchema.safeParse({ ...valid, email: "no-es-email" }).success, false);
  assert.equal(contactSchema.safeParse({ ...valid, message: "hola" }).success, false);
  assert.equal(contactSchema.safeParse({ ...valid, name: "x".repeat(101) }).success, false);
});
