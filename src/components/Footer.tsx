import Link from "next/link";
import { CAMPUS_HOURS, SITE_NAME, SOCIAL, getAddress } from "@/lib/site";
import { getPhone } from "@/lib/whatsapp";

export function Footer() {
  const address = getAddress();
  const phone = getPhone();

  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div className="footer-brand">
          <p className="footer-name">{SITE_NAME}</p>
          {address && <p>{address}</p>}
          <p>{CAMPUS_HOURS.open}. {CAMPUS_HOURS.closed}.</p>
          {phone && <p><a href={phone.href}>{phone.label}</a></p>}
        </div>
        <nav aria-label="Footer navigation">
          <Link href="/courses">Courses</Link>
          <Link href="/campus">Campus</Link>
          <Link href="/about">Founder and students</Link>
        </nav>
        <nav aria-label="Social links">
          <a href={SOCIAL.facebook} target="_blank" rel="noreferrer">Facebook</a>
          <a href={SOCIAL.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a href={SOCIAL.campusInstagram} target="_blank" rel="noreferrer">Karachi campus Instagram</a>
          <a href={SOCIAL.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </nav>
      </div>
    </footer>
  );
}
