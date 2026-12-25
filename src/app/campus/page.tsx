import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CAMPUS_HOURS, CAMPUS_LANDMARK, SOCIAL, getAddress, getMapLink } from "@/lib/site";
import { getPhone } from "@/lib/whatsapp";
import { ContactLink } from "@/components/ContactLink";
import { PreviewNotice } from "@/components/PreviewNotice";

export const metadata: Metadata = {
  title: "Campus and contact",
  description: "Address, opening hours and contact details for the Art of Freelancing campus on Tariq Road, Karachi.",
  alternates: { canonical: "/campus" },
};

export default function CampusPage() {
  const address = getAddress();
  const map = getMapLink();
  const phone = getPhone();

  return (
    <main>
      <PreviewNotice />
      <div className="shell page">
        <h1>Our <span className="brush brush-gold">Karachi</span> campus</h1>
        <div className="split campus-top">
          <div>
            <dl className="contact-list">
              {address && <div><dt>Address</dt><dd>{address}<br />{CAMPUS_LANDMARK}{map && <><br /><a href={map} target="_blank" rel="noreferrer">Get directions</a></>}</dd></div>}
              <div><dt>Hours</dt><dd>{CAMPUS_HOURS.open}<br />{CAMPUS_HOURS.closed}</dd></div>
              {phone && <div><dt>Phone and WhatsApp</dt><dd><a href={phone.href}>{phone.label}</a></dd></div>}
            </dl>
            <ContactLink />
          </div>
          <Image className="tilt" src="/images/class-students.jpg" alt="Students taking notes during a class" width={494} height={202} sizes="(max-width: 900px) 100vw, 494px" loading="eager" />
        </div>
        <section className="about">
          <h2>About the institute</h2>
          <p>Hamid Tariq founded Art of Freelancing in 2020 to help young people in Pakistan build skills they can use to work as freelancers. Classes are taught face to face, so you can ask questions as you go.</p>
          <p><Link className="text-link" href="/about">Meet Hamid and our students</Link></p>
          <p>Follow us on <a href={SOCIAL.campusInstagram} target="_blank" rel="noreferrer">Instagram</a>, <a href={SOCIAL.facebook} target="_blank" rel="noreferrer">Facebook</a> or <a href={SOCIAL.linkedin} target="_blank" rel="noreferrer">LinkedIn</a> for batch announcements.</p>
        </section>
        <div className="gallery">
          <Image src="/images/class-session.jpg" alt="A full classroom watching a projected lesson" width={488} height={202} sizes="(max-width: 640px) 100vw, 50vw" />
          <Image src="/images/class-instructor.jpg" alt="An instructor speaking to students from a lectern" width={494} height={238} sizes="(max-width: 640px) 100vw, 50vw" />
        </div>
      </div>
    </main>
  );
}
