import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const load = (lang: string) => JSON.parse(readFileSync(`messages/${lang}.json`, "utf8"));

// Devuelve la "forma" del diccionario: claves y largo de las listas, sin los textos
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, shape(inner)]));
  }
  return typeof value;
}

for (const lang of ["en", "it", "zh"]) {
  test(`${lang}.json tiene las mismas claves que es.json`, () => {
    assert.deepEqual(shape(load(lang)), shape(load("es")));
  });
}
