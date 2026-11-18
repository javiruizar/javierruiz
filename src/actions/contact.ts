"use server";

import { headers } from "next/headers";
import { services } from "@/content/site";
import { isContactMethod, needsPhone, type ContactField, type ContactState } from "@/lib/contact";
import { buildConfirmationEmail, buildContactEmail, type ContactEmailInput } from "@/lib/contact-email";
import { isTooFast, letterCount, looksLikeSpam, messageWithoutLinks } from "@/lib/contact-spam";

/**
 * Server Action del formulario de contacto. Con la API REST de Resend envía dos emails:
 * la consulta a Javier y una confirmación al cliente con la vía por la que se le contactará.
 *
 * Variables de entorno (en .env.local y en Vercel):
 *   RESEND_API_KEY      clave de la API de Resend
 *   CONTACT_TO_EMAIL    buzón que recibe los mensajes
 *   CONTACT_FROM_EMAIL  remitente verificado en Resend (p. ej. "Web javierruiz.org <contacto@javierruiz.org>")
 */

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 3;
// Límite por IP en memoria: en serverless es por instancia, suficiente contra abusos básicos.
const submissions = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (submissions.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    submissions.set(ip, recent);
    return true;
  }
  recent.push(now);
  submissions.set(ip, recent);
  return false;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Dígitos con separadores habituales y "+" inicial opcional; entre 9 y 15 cifras (E.164).
const PHONE_RE = /^\+?[\d\s().-]+$/;

function isValidPhone(phone: string) {
  const digits = phone.replace(/\D/g, "").length;
  return phone.length <= 30 && PHONE_RE.test(phone) && digits >= 9 && digits <= 15;
}

async function sendEmail(apiKey: string, payload: Record<string, unknown>) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    console.error("[contacto] Resend respondió", res.status, await res.text());
    throw new Error(`Resend ${res.status}`);
  }
}

/** Respuesta a los bots: creen que han tenido éxito, pero no se envía nada. */
function fakeSuccess(reason: string): ContactState {
  console.warn(`[contacto] Envío descartado como spam (${reason})`);
  return { status: "success", message: "¡Gracias! Te responderemos lo antes posible." };
}

function field(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function sendContact(prev: ContactState, formData: FormData): Promise<ContactState> {
  const result = await handleContact(formData);
  // `attempt` cambia en cada envío: el formulario lo usa como key para repoblar los campos.
  return { ...result, attempt: (prev.attempt ?? 0) + 1 };
}

async function handleContact(formData: FormData): Promise<ContactState> {
  // Honeypot: los humanos no ven este campo; si viene relleno, se finge éxito.
  if (field(formData, "company_website")) return fakeSuccess("honeypot");
  // Enviado demasiado rápido (o sin el JavaScript del formulario): bot.
  if (isTooFast(field(formData, "elapsed"))) return fakeSuccess("demasiado rápido");

  const values = {
    // Campos de una línea: sin saltos de línea (el nombre acaba en el asunto del email).
    name: field(formData, "name").replace(/\s+/g, " "),
    email: field(formData, "email").replace(/\s+/g, ""),
    phone: field(formData, "phone").replace(/\s+/g, " "),
    contact_method: field(formData, "contact_method") || "email",
    website: field(formData, "website").replace(/\s+/g, ""),
    service: field(formData, "service"),
    message: field(formData, "message"),
  };

  if (looksLikeSpam(values)) return fakeSuccess("contenido de spam");

  const errors: Partial<Record<ContactField, string>> = {};
  if (values.name.length < 2 || values.name.length > 100) errors.name = "Indica tu nombre.";
  if (!EMAIL_RE.test(values.email) || values.email.length > 200) errors.email = "Introduce un email válido.";
  if (!isContactMethod(values.contact_method)) {
    errors.contact_method = "Elige cómo prefieres que te contactemos.";
  } else if (needsPhone(values.contact_method) && !values.phone) {
    errors.phone = "Indica tu teléfono para poder contactarte por esta vía.";
  }
  if (values.phone && !errors.phone && !isValidPhone(values.phone)) errors.phone = "Introduce un teléfono válido.";
  if (values.website.length > 200) errors.website = "La dirección es demasiado larga.";
  if (values.message.length < 10) errors.message = "Cuéntanos un poco más (mínimo 10 caracteres).";
  else if (letterCount(messageWithoutLinks(values.message)) < 10) {
    errors.message = "Cuéntanos con tus palabras qué necesitas, no solo un enlace.";
  }
  if (values.message.length > 5000) errors.message = "El mensaje es demasiado largo (máximo 5000 caracteres).";
  if (formData.get("privacy") !== "on") errors.privacy = "Debes aceptar la política de privacidad.";

  if (Object.keys(errors).length > 0 || !isContactMethod(values.contact_method)) {
    return { status: "error", message: "Revisa los campos marcados.", errors, values };
  }

  const headerList = await headers();
  const ip = headerList.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(ip)) {
    return {
      status: "error",
      message: "Has enviado varios mensajes seguidos. Inténtalo de nuevo en unos minutos.",
      values,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error("[contacto] Faltan variables de entorno RESEND_API_KEY / CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL");
    return {
      status: "error",
      message: "El formulario no está disponible ahora mismo. Escríbenos directamente por email.",
      values,
    };
  }

  const serviceLabel = services.find((s) => s.id === values.service)?.title ?? "Sin especificar";
  const emailInput: ContactEmailInput = {
    name: values.name,
    email: values.email,
    phone: values.phone,
    contactMethod: values.contact_method,
    website: values.website,
    message: values.message,
    serviceLabel,
  };

  // 1) La consulta a Javier: si falla, el cliente debe saberlo y reintentar.
  try {
    await sendEmail(apiKey, { from, to: [to], reply_to: values.email, ...buildContactEmail(emailInput) });
  } catch (error) {
    console.error("[contacto] Error al enviar", error);
    return {
      status: "error",
      message: "No se ha podido enviar el mensaje. Inténtalo de nuevo o escríbenos por email.",
      values,
    };
  }

  // 2) La confirmación al cliente: si falla, la consulta ya ha llegado, así que no se muestra error.
  //    Sus respuestas van al buzón de Javier (reply_to).
  let confirmationSent = true;
  try {
    await sendEmail(apiKey, { from, to: [values.email], reply_to: to, ...buildConfirmationEmail(emailInput) });
  } catch (error) {
    confirmationSent = false;
    console.error("[contacto] Error al enviar la confirmación al cliente", error);
  }

  return {
    status: "success",
    message: confirmationSent
      ? `¡Gracias! Hemos recibido tu mensaje y te hemos enviado una confirmación a ${values.email}.`
      : "¡Gracias! Hemos recibido tu mensaje y te responderemos lo antes posible.",
    values: { service: values.service, contact_method: values.contact_method, email: values.email, phone: values.phone },
  };
}
