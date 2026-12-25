import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCourse, validateLocalImagePath } from "@/lib/courses";
import { formatBatch, formatFee } from "@/lib/format";
import { SITE_NAME, getAddress, getSiteUrl } from "@/lib/site";
import { getCourseReviews } from "@/lib/reviews";
import { getPhone } from "@/lib/whatsapp";
import { ContactLink } from "@/components/ContactLink";
import { CourseArt } from "@/components/CourseArt";
import { Diamonds } from "@/components/Diamonds";
import { JsonLd } from "@/components/JsonLd";
import { PreviewNotice } from "@/components/PreviewNotice";
import { ReviewList } from "@/components/ReviewList";
import { CatalogueState } from "@/components/States";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await getCourse(slug);
  if (result.status !== "ok") return { title: "Course details", robots: { index: false } };
  return {
    title: `${result.course.title} course in Karachi`,
    description: result.course.summary,
    alternates: { canonical: `/courses/${slug}` },
  };
}

export default async function CoursePage({ params }: Props) {
  const { slug } = await params;
  const result = await getCourse(slug);

  if (result.status === "not_found") notFound();
  if (result.status !== "ok") return <main className="shell page"><CatalogueState type={result.status} /></main>;

  const { course } = result;
  const phone = getPhone();
  const address = getAddress();
  const cover = validateLocalImagePath(course.cover_path);
  const batch = formatBatch(course.next_batch);
  const reviews = getCourseReviews(course.slug);
  const facts = [
    ["Fee", formatFee(course.fee_pkr) ?? "Ask the campus"],
    ["Duration", course.duration],
    ["Next batch", batch ?? "Ask the campus"],
    ["Timings", course.schedule],
    ["Classes", course.mode],
  ].filter((fact): fact is [string, string] => Boolean(fact[1]));

  return (
    <main className="has-bar">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Course",
        name: course.title,
        description: course.summary,
        url: `${getSiteUrl()}/courses/${course.slug}`,
        provider: { "@type": "EducationalOrganization", name: SITE_NAME, url: getSiteUrl() },
        ...(typeof course.fee_pkr === "number" && { offers: { "@type": "Offer", category: "Paid", price: course.fee_pkr, priceCurrency: "PKR" } }),
        ...(batch && { hasCourseInstance: { "@type": "CourseInstance", courseMode: "Onsite", startDate: course.next_batch, ...(address && { location: address }) } }),
      }} />
      <PreviewNotice />
      <section className="course-hero">
        <Diamonds />
        <div className="shell course-hero-inner">
          <div>
          <Link className="back-link" href="/courses">All courses</Link>
          <h1>{course.title}</h1>
          <p className="lead">{course.summary}</p>
          </div>
          <div className="hero-art">
            {cover ? <Image src={cover} alt={course.cover_alt || ""} fill sizes="(max-width: 900px) 100vw, 440px" /> : <CourseArt slug={course.slug} />}
          </div>
        </div>
      </section>
      <div className="shell course-layout">
        <aside className="course-facts" aria-label="Course facts">
          <dl>{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <ContactLink course={course.title} />
          {phone && <p>Or call <a href={phone.href}>{phone.label}</a></p>}
        </aside>
        <div className="course-body">
          {course.best_for && <section><h2>Is it for you?</h2><p>{course.best_for}</p></section>}
          {course.outcomes?.length ? (
            <section>
              <h2>What you will learn to do</h2>
              <ul className="outcomes">{course.outcomes.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
          ) : null}
          {course.modules?.length ? (
            <section>
              <h2>Full syllabus</h2>
              {course.modules.map((module, index) => (
                <details key={module.title} open={index === 0}>
                  <summary>{module.title}</summary>
                  <ul>{module.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
                </details>
              ))}
            </section>
          ) : course.syllabus?.length ? (
            <section>
              <h2>Syllabus</h2>
              <ul>{course.syllabus.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
          ) : null}
          {reviews.length > 0 && (
            <section>
              <h2>What students say</h2>
              <ReviewList reviews={reviews} />
            </section>
          )}
        </div>
      </div>
      <div className="mobile-contact-bar">
        <ContactLink course={course.title} label="Ask about this course on WhatsApp" />
      </div>
    </main>
  );
}
