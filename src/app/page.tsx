import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getCatalogue } from "@/lib/courses";
import { formatBatch, formatFee } from "@/lib/format";
import { CAMPUS_HOURS, CAMPUS_LANDMARK, SITE_NAME, SOCIAL, getAddress, getMapLink, getSiteUrl } from "@/lib/site";
import { FEATURED_REVIEWS } from "@/lib/reviews";
import { getPhone } from "@/lib/whatsapp";
import { ContactLink } from "@/components/ContactLink";
import { CourseList } from "@/components/CourseList";
import { Diamonds } from "@/components/Diamonds";
import { JsonLd } from "@/components/JsonLd";
import { PreviewNotice } from "@/components/PreviewNotice";
import { ReviewList } from "@/components/ReviewList";

export const metadata: Metadata = {
  title: { absolute: "Freelancing courses in Karachi | Art of Freelancing" },
  description: "In-person Amazon VA, digital marketing, QuickBooks, data entry and Upwork courses at our Tariq Road campus in Karachi. See fees and full syllabuses.",
  alternates: { canonical: "/" },
};

export default async function Home() {
  const catalogue = await getCatalogue();
  const address = getAddress();
  const map = getMapLink();

  const upcoming = catalogue.courses
    .filter((course) => formatBatch(course.next_batch))
    .sort((a, b) => a.next_batch!.localeCompare(b.next_batch!))[0];
  const fees = catalogue.courses.flatMap((course) => (typeof course.fee_pkr === "number" ? [course.fee_pkr] : []));
  const lowest = formatFee(fees.length ? Math.min(...fees) : null);
  const highest = formatFee(fees.length ? Math.max(...fees) : null);

  const faqs = [
    { q: "Are the classes online?", a: "No. Classes are held in person at our campus on Tariq Road, Karachi." },
    ...(lowest && highest ? [{ q: "How much do the courses cost?", a: lowest === highest ? `Courses cost ${lowest}.` : `Fees run from ${lowest} to ${highest}, depending on the course. Each course page shows its own fee.` }] : []),
    { q: "I have no skill yet. Where should I start?", a: "Data Entry & VA covers everyday computer tasks and is the simplest first step. Upwork Freelancing suits you better once you have a skill to offer clients." },
    { q: "When does the next batch start?", a: "Each course shows its next batch once the date is set. If you do not see a date, message us and we will tell you." },
  ];

  return (
    <main>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "EducationalOrganization",
        name: SITE_NAME,
        url: getSiteUrl(),
        logo: `${getSiteUrl()}/images/logo.png`,
        sameAs: Object.values(SOCIAL),
        foundingDate: "2020",
        founder: { "@type": "Person", name: "Hamid Tariq" },
        ...(address && { address: { "@type": "PostalAddress", streetAddress: address, addressLocality: "Karachi", addressCountry: "PK" } }),
        ...(getPhone() && { telephone: getPhone()!.href.replace("tel:", "") }),
      }} />
      <PreviewNotice />
      <section className="hero" aria-labelledby="hero-title">
        <Diamonds />
        <div className="shell hero-inner">
          <div>
            <h1 id="hero-title">Learn a skill you can <span className="brush">freelance</span> with</h1>
            <p className="lead">Short, in-person courses at our Tariq Road campus in Karachi. Pick a course, check the fee and syllabus, and join the next batch.</p>
            <div className="actions">
              <Link className="button" href="#courses">See courses and fees</Link>
              <ContactLink className="button button-outline" />
            </div>
            {upcoming && (
              <p className="next-batch">
                Next batch: <Link href={`/courses/${upcoming.slug}`}>{upcoming.title}</Link>, {formatBatch(upcoming.next_batch)}
              </p>
            )}
          </div>
          <div className="hero-photos">
            <Image src="/images/class-instructor.jpg" alt="An instructor speaking to students from a lectern at the campus" width={988} height={476} quality={90} sizes="(max-width: 560px) 100vw, 480px" loading="eager" fetchPriority="high" />
            {lowest && <p className="price-tag">Courses from {lowest}</p>}
            <Image src="/images/class-students.jpg" alt="Students taking notes during a class" width={988} height={404} quality={90} sizes="(max-width: 560px) 100vw, 480px" loading="eager" />
          </div>
        </div>
      </section>

      <section className="section shell" id="courses" aria-labelledby="courses-title">
        <h2 id="courses-title">Pick your <span className="brush brush-gold">course</span></h2>
        <CourseList catalogue={catalogue} />
        <p><Link className="text-link" href="/courses">Not sure which to pick? Compare who each course suits</Link></p>
      </section>

      <section className="band-dark" aria-labelledby="join-title">
        <div className="shell section">
          <h2 id="join-title">How to join</h2>
          <ol className="steps">
            <li><h3>Message us</h3><p>Tell us which course you want. We will share the batch date, class timings and fee.</p></li>
            <li><h3>Visit the campus</h3><p>See the classroom and ask your questions. We are open {CAMPUS_HOURS.open}.</p></li>
            <li><h3>Confirm your seat</h3><p>Complete your admission with the campus team and start with the next batch.</p></li>
          </ol>
        </div>
      </section>

      <section className="section shell split founder" aria-labelledby="founder-title">
        <div>
          <h2 id="founder-title">Meet our <span className="brush brush-gold">founder</span></h2>
          <p className="lead">Hamid Tariq started Art of Freelancing in 2020 to help young people in Pakistan build skills they can use to work as freelancers.</p>
          <div className="link-row"><Link className="text-link" href="/about">More about Hamid and our students</Link></div>
        </div>
        <Image className="tilt" src="/images/founder-hamid-tariq.jpg" alt="Hamid Tariq, founder of Art of Freelancing, at his desk" width={720} height={710} quality={90} sizes="(max-width: 480px) 100vw, 440px" />
      </section>

      <section className="section shell reviews-section" aria-labelledby="feedback-title">
        <h2 id="feedback-title">What students say</h2>
        <ReviewList reviews={FEATURED_REVIEWS} />
        <p><Link className="text-link" href="/about#feedback">Read all student feedback</Link></p>
      </section>

      <section className="band-orange" id="campus" aria-labelledby="campus-title">
        <div className="section shell split">
        <Image className="tilt" src="/images/class-session.jpg" alt="A full classroom watching a projected lesson" width={976} height={404} quality={90} sizes="(max-width: 560px) 100vw, 494px" />
        <div>
          <h2 id="campus-title">Visit us on Tariq Road</h2>
          {address && <p>{address}<br />{CAMPUS_LANDMARK}</p>}
          <p>{CAMPUS_HOURS.open}<br />{CAMPUS_HOURS.closed}</p>
          <div className="link-row">
            {map && <a className="text-link" href={map} target="_blank" rel="noreferrer">Get directions</a>}
            <Link className="text-link" href="/campus">About the campus</Link>
          </div>
        </div>
        </div>
      </section>

      <section className="section shell faq" aria-labelledby="faq-title">
        <h2 id="faq-title">Common questions</h2>
        <div>
          {faqs.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </section>
    </main>
  );
}
