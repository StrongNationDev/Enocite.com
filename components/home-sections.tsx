import Link from "next/link";
import { servicePages } from "@/lib/service-content";
import {
  serviceContactHref,
  type ServiceSlug,
} from "@/lib/service-options";
import InsightCard from "@/components/insight-card";
import { getInsightArticleSummaries } from "@/lib/insights";

const situations = [
  {
    title: "Considering a Wikipedia article",
    description:
      "Understand the available independent coverage before investing in drafting or submission.",
    service: "wikipedia-notability-assessment",
  },
  {
    title: "A draft has been declined",
    description:
      "Review the feedback, sourcing and policy concerns to identify constructive next steps.",
    service: "wikipedia-draft-review",
  },
  {
    title: "An article is at risk of deletion",
    description:
      "Organise relevant evidence and understand the editorial discussion without promises about its outcome.",
    service: "wikipedia-deletion-consultation",
  },
  {
    title: "An existing article needs attention",
    description:
      "Get a policy-aware review of sourcing, neutrality, accuracy or structure.",
    service: "wikipedia-article-improvement",
  },
  {
    title: "You need better source research",
    description:
      "Identify and assess independent coverage that may be relevant to the subject.",
    service: "source-research",
  },
  {
    title: "You are unsure where you stand",
    description:
      "Start with a measured assessment, including an honest view if the evidence is not sufficient.",
  },
] satisfies readonly {
  title: string;
  description: string;
  service?: ServiceSlug;
}[];

const steps = [
  {
    title: "Understand the subject",
    description:
      "Clarify the subject, context and what you hope to learn from an assessment.",
  },
  {
    title: "Find relevant sources",
    description:
      "Identify potentially useful independent coverage beyond owned or promotional material.",
  },
  {
    title: "Evaluate the evidence",
    description:
      "Consider source reliability, independence and the depth of coverage.",
  },
  {
    title: "Apply relevant standards",
    description:
      "Review how the evidence may relate to applicable Wikipedia policies and guidelines.",
  },
  {
    title: "Explain next steps",
    description:
      "Share the findings, limitations and a recommendation without guaranteeing an outcome.",
  },
];

const faqs = [
  {
    question: "Can ENOCITE guarantee that an article will be approved?",
    answer:
      "No. ENOCITE cannot control Wikipedia's volunteer editors or editorial processes and does not guarantee publication, approval, retention or protection from deletion.",
  },
  {
    question: "How do you assess whether a subject may be eligible?",
    answer:
      "We review the subject and relevant independent coverage, considering source reliability, independence and the depth of coverage against applicable Wikipedia standards. An assessment is an informed evaluation, not a decision on behalf of Wikipedia.",
  },
  {
    question: "What sources are relevant to Wikipedia notability?",
    answer:
      "The relevant sources depend on the subject and applicable guidance. In general, independent, reliable coverage that discusses a subject in meaningful depth is more useful than self-published material, press releases or routine mentions.",
  },
  {
    question: "Can you review an existing Wikipedia article?",
    answer:
      "Yes. A review can consider sourcing, neutrality, accuracy, structure or other agreed editorial questions. Any recommendations or edits remain subject to Wikipedia's community processes.",
  },
  {
    question: "Can you help with a declined draft or deletion discussion?",
    answer:
      "We can review the relevant feedback, sources and policies, then explain possible options. We cannot promise that a draft will be accepted or that an article will be retained.",
  },
  {
    question: "Do you work with companies and individuals?",
    answer:
      "ENOCITE's research and editorial consultancy is intended for individuals, businesses, organisations and other subjects. The appropriate scope depends on the circumstances and available evidence.",
  },
  {
    question: "Is ENOCITE affiliated with Wikipedia?",
    answer:
      "No. ENOCITE is an independent consultancy and is not affiliated with, endorsed by or officially connected to Wikipedia or the Wikimedia Foundation.",
  },
  {
    question: "What if the available evidence is insufficient?",
    answer:
      "We will explain that clearly. An honest conclusion may be that the sources reviewed do not currently support moving ahead, and we will not recommend article creation simply to sell a service.",
  },
];

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Independent research. Editorial clarity.</p>
          <h1>
            Wikipedia research and editing.{" "}
            <em>Evidence-led editorial decisions.</em>
          </h1>
          <p className="hero-description">
            ENOCITE takes on article research, drafting and substantive editing,
            alongside notability assessments and policy-aware consultancy. We
            start with independent sources and explain what the evidence can
            support.
          </p>
          <div className="hero-actions">
            <Link
              className="button button--copper"
              href={serviceContactHref("wikipedia-article-editing")}
            >
              Discuss article editing <span aria-hidden="true">→</span>
            </Link>
            <Link className="button button--outline" href="/services/">
              Explore all services
            </Link>
          </div>
          <p className="hero-disclaimer">
            <strong>Independent consultancy.</strong> ENOCITE is not affiliated
            with or endorsed by Wikipedia or the Wikimedia Foundation.
          </p>
        </div>
        <div
          className="research-visual"
          role="img"
          aria-label="Abstract illustration of source documents being organised for editorial review"
        >
          <p className="visual-label">A considered view of the evidence</p>
          <div className="source-sheet" aria-hidden="true">
            <div className="source-sheet-top">
              <span>Source review</span>
              <span>RESEARCH / 01</span>
            </div>
            <span className="source-line source-line--medium" />
            <span className="source-line" />
            <span className="source-line source-line--short" />
            <span className="source-line" />
            <div className="source-note">
              <span className="source-note-mark">✓</span>
              <span>Independent coverage considered in context</span>
            </div>
          </div>
          <p className="visual-caption">
            Understand what the sources support before deciding what comes next.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Introduction() {
  return (
    <section className="intro-section">
      <div className="container intro-grid">
        <div className="intro-copy">
          <p className="eyebrow">A research-first perspective</p>
          <h2>Good editorial decisions begin with good research.</h2>
          <p>
            A subject&apos;s own website, press releases and promotional
            mentions do not, on their own, establish encyclopedic notability.
            Wikipedia places importance on independent, reliable sources that
            discuss a subject in meaningful depth.
          </p>
          <p>
            Before drafting or editing, it helps to understand what the
            available evidence can—and cannot—support.
          </p>
        </div>
        <div className="intro-aside" aria-label="Our working principles">
          <div className="principle">
            <span className="principle-number">01</span>
            <span>
              <strong>Evidence before advice</strong>
              <span>Start with sources, not assumptions.</span>
            </span>
          </div>
          <div className="principle">
            <span className="principle-number">02</span>
            <span>
              <strong>Honest assessment</strong>
              <span>Explain limitations as clearly as possibilities.</span>
            </span>
          </div>
          <div className="principle">
            <span className="principle-number">03</span>
            <span>
              <strong>Editorial independence</strong>
              <span>Respect the community&apos;s role and decisions.</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Situations() {
  return (
    <section className="section situations-section" id="situations">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Where to begin</p>
          <h2>Find the right next step for your situation.</h2>
          <p>
            Wikipedia questions are not all the same. Begin with the issue you
            are trying to understand.
          </p>
        </div>
        <div className="situation-grid">
          {situations.map((item, index) => (
            <article className="situation-card" key={item.title}>
              <span className="situation-card-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <Link
                className="text-link"
                href={
                  item.service
                    ? serviceContactHref(item.service)
                    : "/contact/"
                }
              >
                Discuss your situation <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicesOverview() {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Research and editorial support</p>
          <h2>Research, drafting and editing across the editorial process.</h2>
          <p>
            ENOCITE can perform substantive source research, article drafting
            and editing, as well as assessments and policy-aware guidance. The
            right scope depends on the evidence and your circumstances.
          </p>
        </div>
        <div className="service-grid">
          {servicePages.map((service, index) => (
            <article className="service-card" key={service.slug}>
              <span className="service-index">
                SERVICE / {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{service.title}</h3>
              <p>{service.cardDescription}</p>
              <p>{service.deliverables[0]}</p>
              <Link className="text-link" href={`/services/${service.slug}/`}>
                Explore this service <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AssessmentProcess() {
  return (
    <section className="section process-section" id="approach">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">The ENOCITE assessment</p>
          <h2>A careful process, with clear findings.</h2>
          <p>
            An assessment helps you understand the available evidence. It is
            not a promise of eligibility or a prediction of what Wikipedia
            editors will decide.
          </p>
        </div>
        <div className="process-list">
          {steps.map((step, index) => (
            <article className="process-step" key={step.title}>
              <span className="process-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-grid">
        <div className="about-copy">
          <p className="eyebrow">Why ENOCITE</p>
          <h2>Sound judgement, grounded in sources.</h2>
          <p>
            Wikipedia work calls for more than polished writing. It requires
            care with evidence, neutrality and the limits of an outside
            consultant&apos;s role.
          </p>
          <ul className="value-list">
            <li>Research before recommendations</li>
            <li>Clear, candid assessments</li>
            <li>Neutral writing principles</li>
            <li>Policy-aware editorial guidance</li>
            <li>Transparent communication</li>
            <li>No promises of editorial outcomes</li>
          </ul>
        </div>
        <div className="editorial-card">
          <span className="editorial-card-mark" aria-hidden="true">
            “
          </span>
          <blockquote>
            A useful recommendation begins with what the evidence actually
            says.
          </blockquote>
          <p>
            If the available coverage is not enough, that is important to know
            before moving forward.
          </p>
        </div>
      </div>
    </section>
  );
}

export function EditorialIndependence() {
  return (
    <section className="independence-section">
      <div className="container independence-grid">
        <div className="independence-copy">
          <p className="eyebrow">Editorial independence</p>
          <h2>Our role is guidance. Wikipedia&apos;s community makes its own decisions.</h2>
          <p>
            ENOCITE is an independent consultancy, not part of Wikipedia or
            the Wikimedia Foundation. We do not control editors, approval,
            publication or retention. Paid editing should be disclosed and
            handled in line with applicable Wikipedia policies.
          </p>
        </div>
        <aside className="independence-note">
          <strong>Transparency is part of the work.</strong>
          We support informed, policy-aware decisions. Final editorial
          decisions remain with Wikipedia&apos;s volunteer community and
          applicable processes.
          <div className="independence-links">
            <Link href="/transparency/">Our transparency commitments</Link>
            <Link href="/editorial-standards/">Editorial standards</Link>
          </div>
        </aside>
      </div>
    </section>
  );
}

export function ClientFeedbackPreview() {
  return (
    <section className="client-feedback-promo">
      <div className="container client-feedback-promo-inner">
        <div>
          <p className="eyebrow">Client experience</p>
          <h2>Built on Professional Relationships</h2>
          <p>
            Quality work, dependable delivery and clear communication remain
            central to every client engagement.
          </p>
        </div>
        <Link className="text-link" href="/client-feedback/">
          Read Client Feedback <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}

export function InsightsPreview() {
  const articles = getInsightArticleSummaries().slice(0, 4);

  return (
    <section className="section insights-section" id="insights">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Insights and guidance</p>
          <h2>Useful questions deserve considered answers.</h2>
          <p>
            Practical explainers connect Wikipedia policy and process to
            research and editorial decisions. Drafts are clearly marked until
            review is complete.
          </p>
        </div>
        <div className="insight-grid">
          {articles.map((article) => (
            <InsightCard article={article} key={article.slug} />
          ))}
        </div>
        <div className="insights-preview-link">
          <Link className="text-link" href="/insights/">
            Explore all insights <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="section faq-section" id="faq">
      <div className="container faq-layout">
        <div className="faq-aside">
          <p className="eyebrow">Common questions</p>
          <h2 className="faq-title">Clear answers, without guarantees.</h2>
          <p>
            Every subject is different. If you have a question that is not
            covered here, start with an enquiry.
          </p>
        </div>
        <div className="faq-list">
          {faqs.map((faq) => (
            <details className="faq-item" key={faq.question}>
              <summary>{faq.question}</summary>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="final-cta">
      <div className="container cta-inner">
        <div className="cta-copy">
          <p className="eyebrow">Begin with a clearer view</p>
          <h2>Understand your Wikipedia position before taking the next step.</h2>
          <p>
            Whether you are considering an article, reviewing a draft or
            evaluating available sources, start with an informed discussion
            of your requirements.
          </p>
        </div>
        <Link className="button button--copper" href="/contact/">
          Discuss your project <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
