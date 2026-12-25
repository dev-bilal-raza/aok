import { SOCIAL } from "@/lib/site";
import { getWhatsAppLinks } from "@/lib/whatsapp";
import { WhatsAppLink } from "./WhatsAppLink";

export function ContactLink({ course, label = "Ask on WhatsApp", className = "button" }: { course?: string; label?: string; className?: string }) {
  const links = getWhatsAppLinks(course);
  if (links) return <WhatsAppLink className={className} href={links.app} webHref={links.web}>{label}</WhatsAppLink>;
  return <a className={className} href={SOCIAL.campusInstagram} target="_blank" rel="noreferrer">Ask on Instagram</a>;
}
