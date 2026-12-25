import { SOCIAL } from "@/lib/site";
import { getWhatsAppLink } from "@/lib/whatsapp";

export function ContactLink({ course, label = "Ask on WhatsApp", className = "button" }: { course?: string; label?: string; className?: string }) {
  const href = getWhatsAppLink(course);
  return (
    <a className={className} href={href ?? SOCIAL.campusInstagram} target="_blank" rel="noreferrer">
      {href ? label : "Ask on Instagram"}
    </a>
  );
}
