import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/site-footer";
import Header from "@/components/site-header";
import { siteConfig } from "@/lib/site-config";

const title = "Client Feedback | ENOCITE";
const description =
  "Read genuine feedback from previous professional engagements associated with ENOCITE's founder, reflecting clients' experiences of reliability, communication and quality of delivery.";
const canonical = `${siteConfig.siteUrl}/client-feedback/`;
const socialImage = new URL(
  siteConfig.socialPreviewImage,
  siteConfig.siteUrl,
).toString();

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical },
  openGraph: {
    title,
    description,
    siteName: siteConfig.brandName,
    type: "website",
    url: canonical,
    images: [
      {
        url: socialImage,
        width: 600,
        height: 573,
        alt: "ENOCITE official logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialImage],
  },
};

const testimonials: readonly {
  name: string;
  quote: string;
  rating?: true;
}[] = [
  {
    name: "Lilia",
    quote:
      "Excellent work! They were professional, reliable, and communicated clearly throughout the entire process. I would absolutely recommend them to anyone looking for high-quality work and look forward to working with them again in the future.",
  },
  {
    name: "Kester",
    quote:
      "He's fast, efficient and delivered an excellent quality work. Would definitely want to hand over other tasks to him.",
  },
  {
    name: "Haseeb",
    quote:
      "He has an amazing work ethic and delivers on time. Wonderful working with you.",
  },
  {
    name: "Margaret",
    quote:
      "Excellent work, fast, professional, and great communication throughout. I'll definitely work with him again and would highly recommend him!",
  },
  {
    name: "King",
    quote: "Good service provider, responsive and fast.",
    rating: true,
  },
];

export default function ClientFeedbackPage() {
  return (
    <>
      <Header />
      <main className="client-feedback-page">
        <section className="client-feedback-hero">
          <div className="container">
            <nav className="service-breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Client Feedback</span>
            </nav>
            <p className="eyebrow">Client experience</p>
            <h1>The Experience Behind Our Work</h1>
            <div className="client-feedback-intro">
              <p>
                Professional relationships are built through reliable delivery,
                thoughtful communication and a commitment to quality.
              </p>
              <p>
                As ENOCITE continues the work established through its
                predecessor business, NotablePath, we value the experiences
                and feedback shared by clients who have previously worked with
                our founder.
              </p>
              <p>
                The following comments reflect genuine client feedback from
                previous professional engagements.
              </p>
            </div>
          </div>
        </section>

        <section
          className="section client-feedback-section"
          aria-label="Previous client feedback"
        >
          <div className="container">
            <div className="client-feedback-grid">
              {testimonials.map((testimonial) => (
                <article
                  className="client-feedback-card"
                  key={testimonial.name}
                >
                  {testimonial.rating && (
                    <p className="client-feedback-rating">
                      <span aria-hidden="true">★★★★★</span>
                      <span>Five-star rating</span>
                    </p>
                  )}
                  <blockquote>
                    <p>{testimonial.quote}</p>
                  </blockquote>
                  <footer>
                    <cite>{testimonial.name}</cite>
                    <span>Previous client</span>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="client-feedback-cta">
          <div className="container client-feedback-cta-inner">
            <div>
              <p className="eyebrow">A considered next step</p>
              <h2>Considering a Wikipedia research or editorial project?</h2>
              <p>
                Speak with ENOCITE about your requirements, the available
                evidence and the appropriate editorial approach.
              </p>
            </div>
            <Link className="button button--copper" href="/contact/">
              Discuss Your Project <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
