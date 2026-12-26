import Link from "next/link";
import Footer from "@/components/site-footer";
import Header from "@/components/site-header";
import type {
  InformationLink,
  InformationPageContent,
} from "@/lib/information-content";
import { siteConfig } from "@/lib/site-config";

function ContentLink({ link }: { link: InformationLink }) {
  const content = (
    <>
      <span>{link.label}</span>
      <span aria-hidden="true">{link.external ? "↗" : "→"}</span>
    </>
  );

  if (link.external) {
    return (
      <a
        className="information-link"
        href={link.href}
        rel="noreferrer"
        target="_blank"
      >
        {content}
        {link.description && <small>{link.description}</small>}
      </a>
    );
  }

  return (
    <Link className="information-link" href={link.href}>
      {content}
      {link.description && <small>{link.description}</small>}
    </Link>
  );
}

export default function InformationPage({
  page,
}: {
  page: InformationPageContent;
}) {
  const canonical = `${siteConfig.siteUrl}/${page.slug}/`;
  const aboutPageData =
    page.slug === "about"
      ? {
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: page.title,
          description: page.description,
          url: canonical,
        }
      : null;

  return (
    <>
      <Header />
      <main className="information-page">
        <section className="information-hero">
          <div className="container">
            <nav className="service-breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{page.heading}</span>
            </nav>
            <p className="eyebrow">{page.eyebrow}</p>
            <h1>{page.heading}</h1>
            <p className="information-intro">{page.intro}</p>
          </div>
        </section>

        {page.reviewNotice && (
          <aside className="container information-review-notice">
            <div>
              <p className="eyebrow">Publication check</p>
              <h2>{page.reviewNotice.heading}</h2>
              <p>{page.reviewNotice.description}</p>
              <ul>
                {page.reviewNotice.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </aside>
        )}

        {page.sections.map((section, index) => (
          <section
            className={`section information-section${index % 2 === 1 ? " information-section--paper" : ""}`}
            key={section.heading}
          >
            <div className="container">
              <div className="information-section-heading">
                {section.eyebrow && (
                  <p className="eyebrow">{section.eyebrow}</p>
                )}
                <h2>{section.heading}</h2>
              </div>
              {section.paragraphs?.map((paragraph) => (
                <p className="information-paragraph" key={paragraph}>
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="information-list">
                  {section.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {section.cards && (
                <div
                  className={`information-card-grid${section.cardLayout === "steps" ? " information-card-grid--steps" : ""}`}
                >
                  {section.cards.map((card, cardIndex) => (
                    <article
                      className="information-card"
                      key={card.title}
                    >
                      {section.cardLayout === "steps" && (
                        <span className="information-card-number">
                          {String(cardIndex + 1).padStart(2, "0")}
                        </span>
                      )}
                      <h3>{card.title}</h3>
                      <p>{card.description}</p>
                    </article>
                  ))}
                </div>
              )}
              {section.note && (
                <p className="information-note">{section.note}</p>
              )}
              {section.links && (
                <nav
                  className="information-links"
                  aria-label={`${section.heading} references`}
                >
                  {section.links.map((link) => (
                    <ContentLink key={`${link.href}-${link.label}`} link={link} />
                  ))}
                </nav>
              )}
            </div>
          </section>
        ))}

        <section className="section information-related">
          <div className="container">
            <div className="information-section-heading">
              <p className="eyebrow">Continue exploring</p>
              <h2>Related information</h2>
            </div>
            <nav className="information-links" aria-label="Related information">
              {page.relatedLinks.map((link) => (
                <ContentLink key={`${link.href}-${link.label}`} link={link} />
              ))}
            </nav>
          </div>
        </section>

        <section className="information-cta">
          <div className="container information-cta-inner">
            <div>
              <p className="eyebrow">A useful next step</p>
              <h2>{page.cta.description}</h2>
            </div>
            <Link className="button button--copper" href={page.cta.href}>
              {page.cta.label}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </main>
      {aboutPageData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(aboutPageData).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <Footer />
    </>
  );
}
