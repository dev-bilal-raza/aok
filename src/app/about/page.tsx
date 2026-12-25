import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { REVIEWS } from "@/lib/reviews";
import { ContactLink } from "@/components/ContactLink";
import { Diamonds } from "@/components/Diamonds";
import { PreviewNotice } from "@/components/PreviewNotice";
import { ReviewList } from "@/components/ReviewList";

export const metadata: Metadata = {
  title: "Our founder and students",
  description: "Meet Hamid Tariq, founder of Art of Freelancing in Karachi, and read what students say about their classes.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main>
      <PreviewNotice />
      <section className="course-hero">
        <Diamonds />
        <div className="shell founder-hero">
          <div>
            <h1>Meet <span className="brush">Hamid Tariq</span></h1>
            <p className="lead">Hamid founded Art of Freelancing in 2020 to help young people in Pakistan build skills they can use to work as freelancers.</p>
            <p className="lead">Classes are taught face to face at our Tariq Road campus, so you can ask questions as you go.</p>
            <div className="actions">
              <ContactLink />
              <Link className="button button-outline" href="/courses">See courses and fees</Link>
            </div>
          </div>
          <Image className="tilt" src="/images/founder-hamid-tariq.jpg" alt="Hamid Tariq, founder of Art of Freelancing, at his desk" width={720} height={710} quality={90} sizes="(max-width: 480px) 100vw, 440px" loading="eager" fetchPriority="high" />
        </div>
      </section>

      <section className="section shell" id="feedback" aria-labelledby="feedback-title">
        <h2 id="feedback-title">What students <span className="brush brush-gold">say</span></h2>
        <ReviewList reviews={REVIEWS} className="reviews-wall" />
      </section>
    </main>
  );
}
