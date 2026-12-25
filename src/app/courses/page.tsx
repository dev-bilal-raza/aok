import type { Metadata } from "next";
import { getCatalogue } from "@/lib/courses";
import { ContactLink } from "@/components/ContactLink";
import { CourseList } from "@/components/CourseList";
import { PreviewNotice } from "@/components/PreviewNotice";

export const metadata: Metadata = {
  title: "Courses and fees",
  description: "Compare fees, duration, next batch and who each course suits: Amazon VA, digital marketing, QuickBooks, data entry and Upwork in Karachi.",
  alternates: { canonical: "/courses" },
};

export default async function CoursesPage() {
  return (
    <main>
      <PreviewNotice />
      <div className="shell page">
        <h1>Courses and <span className="brush brush-gold">fees</span></h1>
        <p className="lead">All classes are in person at our Tariq Road campus.</p>
        <h2 className="sr-only">Course list</h2>
        <CourseList catalogue={await getCatalogue()} detailed />
        <section className="ask">
          <h2>Still deciding?</h2>
          <p>Tell us what you have studied and what you want to do. We will help you pick.</p>
          <ContactLink />
        </section>
      </div>
    </main>
  );
}
