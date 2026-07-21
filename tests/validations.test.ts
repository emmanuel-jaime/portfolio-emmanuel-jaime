import { describe, expect, it } from "vitest";
import { validateContact } from "@/lib/validations";

describe("contact validation", () => {
  it("accepts a valid message", () => {
    expect(validateContact({ name: "Ana Pérez", email: "ana@empresa.com", subject: "Oportunidad laboral", message: "Hola Enrique, me gustaría conversar sobre una búsqueda abierta.", company: "" })).toEqual({});
  });

  it("rejects invalid and suspicious input", () => {
    const errors = validateContact({ name: "A", email: "incorrecto", subject: "x", message: "muy corto", company: "spam" });
    expect(errors).toMatchObject({ name: expect.any(String), email: expect.any(String), subject: expect.any(String), message: expect.any(String), company: expect.any(String) });
  });
});
