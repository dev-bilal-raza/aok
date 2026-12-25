import "server-only";
import { isWhatsAppNumberValid } from "./config";

function getNumber(): string | null {
  const number = process.env.AOF_WHATSAPP_NUMBER?.trim();
  return isWhatsAppNumberValid(number) ? number : null;
}

export function getWhatsAppLink(title?: string): string | null {
  const number = getNumber();
  if (!number) return null;
  const message = title
    ? `Assalam o Alaikum AOF Karachi! Mujhe ${title} join karna hai. Kya aap next batch, timings, fees aur admission process bata sakte hain?`
    : "Assalam o Alaikum AOF Karachi! Mujhe courses ke baare mein maloomat chahiye. Kya aap next batches, timings aur fees bata sakte hain?";
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function getPhone(): { href: string; label: string } | null {
  const number = getNumber();
  if (!number) return null;
  const local = /^92(\d{3})(\d{7})$/.exec(number);
  return { href: `tel:+${number}`, label: local ? `0${local[1]} ${local[2]}` : `+${number}` };
}
