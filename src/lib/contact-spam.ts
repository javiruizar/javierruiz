import { site } from "@/content/site";

/**
 * Filtros antispam del formulario de contacto (complementan al honeypot).
 * Los bots que los activan reciben un "éxito" falso y no se envía ningún email.
 */

/** Tiempo mínimo entre que se carga el formulario y se envía. Una persona tarda bastante más. */
export const MIN_FILL_TIME_MS = 3000;

const URL_RE = /(?:https?:\/\/|www\.)\S+/gi;
const MAX_LINKS = 3;
const ownHost = new URL(site.url).hostname.replace(/^www\./, "");

/**
 * `elapsed` lo calcula el navegador al enviar (ms desde que se montó el formulario).
 * Si falta o no es un número, el envío no viene de nuestro formulario con JavaScript: es un bot.
 */
export function isTooFast(elapsed: string) {
  const ms = Number(elapsed);
  return !elapsed || !Number.isFinite(ms) || ms < MIN_FILL_TIME_MS;
}

/** Texto del mensaje sin enlaces: lo que de verdad ha escrito la persona. */
export function messageWithoutLinks(message: string) {
  return message.replace(URL_RE, " ").replace(/\s+/g, " ").trim();
}

/** Letras (de cualquier idioma) que quedan en el mensaje al quitar los enlaces. */
export function letterCount(text: string) {
  return text.match(/\p{L}/gu)?.length ?? 0;
}

function mentionsOwnSite(value: string) {
  return value.toLowerCase().includes(ownHost);
}

/**
 * Patrones típicos de bot que ninguna persona usaría:
 * - poner nuestra propia web como "tu web",
 * - un mensaje que solo es nuestra propia URL,
 * - mensajes cargados de enlaces.
 */
export function looksLikeSpam({ website, message }: { website: string; message: string }) {
  if (website && mentionsOwnSite(website)) return true;
  if (mentionsOwnSite(message) && letterCount(messageWithoutLinks(message)) < 10) return true;
  if ((message.match(URL_RE)?.length ?? 0) > MAX_LINKS) return true;
  return false;
}
