import Link from "next/link";
import {
  getServicePage,
  servicePages,
  type ServicePageContent,
} from "@/lib/service-content";
import { serviceContactHref, type ServiceSlug } from "@/lib/service-options";

function ServiceCard({ service }: { service: ServicePageContent }) {
  return (
    <article className="service-directory-card">
      <span className="service-index">ENOCITE SERVICE</span>
      <h3>{service.title}</h3>
      <p>{service.cardDescription}</p>
      <Link className="text-link" href={`/services/${service.slug}/`}>
        Explore this service <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}

export function ServicesDirectory() {
  return (
    <main>
      <section className="service-directory-hero">
        <div className="container">
          <p className="eyebrow">Wikipedia research and editorial services</p>
          <h1>Research, drafting, editing and policy-aware guidance.</h1>
          <p className="service-directory-intro">
            ENOCITE is an independent Wikipedia research and editorial
            consultancy. We undertake substantive work on articles and drafts
            as well as assessments and advice—starting with evidence, agreeing
            the scope and explaining the limits of what an outside consultant
            can control.
          </p>
          <div className="service-directory-feature">
            <div>
              <p className="eyebrow">Yes, we do the editorial work</p>
              <h2>Hire ENOCITE to research, draft or edit.</h2>
              <p>
                Depending on the evidence and agreed scope, we can research
                independent sources, prepare article drafts, revise existing
                articles and improve citations. We also provide assessments
                and consultancy when that is the work you need.
              </p>
            </div>
            <Link
              className="button button--copper"
              href={serviceContactHref("wikipedia-article-editing")}
            >
              Discuss article editing <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section service-directory-list">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Choose a starting point</p>
            <h2>Services shaped around the evidence and the task.</h2>
            <p>
              Each engagement is scoped to the subject, sources and editorial
              question. A service can produce a practical work product without
              promising a decision by Wikipedia editors.
            </p>
          </div>
          <div className="service-directory-grid">
            {servicePages.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="service-directory-note">
        <div className="container service-directory-note-inner">
          <div>
            <p className="eyebrow">Editorial independence</p>
            <h2>Professional work. Independent community decisions.</h2>
          </div>
          <p>
            We can commit to agreed research, neutral writing, careful
            citations and clear deliverables. Wikipedia editors determine
            whether content is accepted, changed, retained or deleted. Paid
            editing must be disclosed and handled with appropriate
            conflict-of-interest safeguards.
          </p>
        </div>
      </section>

      <section className="service-directory-contact">
        <div className="container service-directory-contact-inner">
          <div>
            <p className="eyebrow">Not sure which service fits?</p>
            <h2>Start with the question you need answered.</h2>
          </div>
          <Link className="button button--copper" href="/contact/">
            Tell us about your project <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}

function RelatedServices({ slugs }: { slugs: readonly ServiceSlug[] }) {
  const related = slugs
    .map((slug) => getServicePage(slug))
    .filter((service): service is ServicePageContent => service !== undefined);

  if (related.length === 0) {
    return null;
  }

  return (
    <section className="section service-related-section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Related services</p>
          <h2>Other useful next steps.</h2>
        </div>
        <div className="service-related-grid">
          {related.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
        <Link className="text-link service-all-link" href="/services/">
          View all services <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}

export function ServiceDetailPage({
  service,
}: {
  service: ServicePageContent;
}) {
  return (
    <main>
      <section className="service-detail-hero">
        <div className="container">
          <nav className="service-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/services/">All services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{service.title}</span>
          </nav>
          <div className="service-detail-hero-grid">
            <div>
              <p className="eyebrow">{service.eyebrow}</p>
              <h1>{service.title}</h1>
              <p className="service-detail-intro">{service.intro}</p>
              <div className="hero-actions service-detail-actions">
                <Link
                  className="button button--copper"
                  href={serviceContactHref(service.slug)}
                >
                  Enquire about {service.title}
                  <span aria-hidden="true">→</span>
                </Link>
                <Link className="button button--outline" href="/services/">
                  All services
                </Link>
              </div>
            </div>
            <aside className="service-feature-note">
              <span className="service-feature-label">A clear scope</span>
              <p>{service.featuredNote}</p>
            </aside>
          </div>
        </div>
      </section>

      <section className="section service-audience-section">
        <div className="container service-two-column">
          <div className="service-section-intro">
            <p className="eyebrow">Who this is for</p>
            <h2>Support for a defined editorial need.</h2>
            <ul className="service-check-list">
              {service.audience.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="service-problem-panel">
            <p className="eyebrow">What it helps address</p>
            <div className="service-problem-list">
              {service.problems.map((problem, index) => (
                <article className="service-problem" key={problem.title}>
                  <span className="service-card-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{problem.title}</h3>
                    <p>{problem.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section service-work-section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">The work</p>
            <h2>What ENOCITE does for this engagement.</h2>
            <p>
              The final scope is agreed before work begins. Every change and
              recommendation is tied to the evidence and the stated task.
            </p>
          </div>
          <div className="service-work-grid">
            {service.work.map((item, index) => (
              <article className="service-work-card" key={item.title}>
                <span className="service-index">
                  WORK / {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
          {service.assessmentOutcomes && (
            <div className="assessment-outcomes">
              <div className="section-heading">
                <p className="eyebrow">Possible assessment findings</p>
                <h2>Clear conclusions, including when not to proceed.</h2>
                <p>
                  These are ENOCITE's findings about the evidence reviewed,
                  not official Wikipedia determinations.
                </p>
              </div>
              <div className="assessment-outcome-grid">
                {service.assessmentOutcomes.map((outcome) => (
                  <article
                    className="assessment-outcome"
                    key={outcome.title}
                  >
                    <h3>{outcome.title}</h3>
                    <p>{outcome.description}</p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section service-process-section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Research and editorial process</p>
            <h2>A careful sequence, with a documented handover.</h2>
          </div>
          <ol className="service-process-list">
            {service.process.map((step, index) => (
              <li className="service-process-step" key={step.title}>
                <span className="process-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section service-handover-section">
        <div className="container service-handover-grid">
          <div>
            <p className="eyebrow">What you receive</p>
            <h2>Defined deliverables, not a promised outcome.</h2>
            <ul className="service-check-list">
              {service.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="service-client-panel">
            <p className="eyebrow">What we need from you</p>
            <h2>A clear brief helps us work accurately.</h2>
            <ul className="service-check-list">
              {service.clientNeeds.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="service-policy-section">
        <div className="container service-policy-inner">
          <div>
            <p className="eyebrow">Policy and independence</p>
            <h2>{service.policyTitle}</h2>
          </div>
          <div className="service-policy-copy">
            <p>{service.policy}</p>
            <nav className="service-policy-links" aria-label="Editorial information">
              <Link href="/editorial-standards/">Editorial standards</Link>
              <Link href="/transparency/">Transparency</Link>
              <Link href="/our-approach/">Our approach</Link>
            </nav>
          </div>
        </div>
      </section>

      <section className="section service-faq-section">
        <div className="container service-faq-layout">
          <div className="service-faq-intro">
            <p className="eyebrow">Frequently asked questions</p>
            <h2>Useful detail before you enquire.</h2>
            <p>
              Every project is different. The scope and recommendation depend
              on the sources, the subject and the applicable process.
            </p>
          </div>
          <div className="faq-list">
            {service.faqs.map((faq) => (
              <details className="faq-item" key={faq.title}>
                <summary>{faq.title}</summary>
                <div className="faq-answer">
                  <p>{faq.description}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <RelatedServices slugs={service.relatedServices} />

      <section className="service-final-cta">
        <div className="container service-final-cta-inner">
          <div>
            <p className="eyebrow">A useful next step</p>
            <h2>Discuss {service.title} with ENOCITE.</h2>
            <p>
              Tell us what you need reviewed, researched or edited. The enquiry
              form will identify this service and does not send or store your
              information.
            </p>
          </div>
          <Link
            className="button button--copper"
            href={serviceContactHref(service.slug)}
          >
            Enquire about this service <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
