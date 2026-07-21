export type ContactInput = {
  name: string;
  email: string;
  subject: string;
  message: string;
  company?: string;
};

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  if (input.company) errors.company = "Solicitud inválida.";
  if (input.name.trim().length < 2) errors.name = "Ingresá al menos 2 caracteres.";
  if (input.name.length > 80) errors.name = "El nombre es demasiado largo.";
  if (!emailPattern.test(input.email.trim())) errors.email = "Ingresá un correo válido.";
  if (input.subject.trim().length < 3) errors.subject = "Contame brevemente el motivo del mensaje.";
  if (input.subject.length > 120) errors.subject = "El asunto es demasiado largo.";
  if (input.message.trim().length < 20) errors.message = "El mensaje debe tener al menos 20 caracteres.";
  if (input.message.length > 3000) errors.message = "El mensaje supera el límite de 3000 caracteres.";
  return errors;
}
