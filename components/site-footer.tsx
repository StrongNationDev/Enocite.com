import Link from "next/link";
import Image from "next/image";
import { navigation, siteConfig } from "@/lib/site-config";
import { AnalyticsPreferencesButton } from "@/components/analytics-provider";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-about">
            <Link
              className="brand brand--footer"
              href="/#home"
              aria-label={`${siteConfig.brandName} home`}
            >
              <Image
                className="brand-logo"
                src="/images/brand/enocite-logo.svg"
                alt="ENOCITE — Wikipedia research and editorial services"
                width={600}
                height={120}
                unoptimized
              />
            </Link>
            <p>{siteConfig.description}</p>
          </div>
          <nav className="footer-column" aria-label="Footer navigation">
            <h2>Explore</h2>
            <ul>
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav className="footer-column" aria-label="Our services">
            <h2>Services</h2>
            <ul>
              <li>
                <Link href="/services/">All services</Link>
              </li>
              <li>
                <Link href="/services/wikipedia-article-editing/">
                  Wikipedia article editing
                </Link>
              </li>
              <li>
                <Link href="/services/wikipedia-article-creation/">
                  Article creation
                </Link>
              </li>
              <li>
                <Link href="/services/wikipedia-notability-assessment/">
                  Notability assessment
                </Link>
              </li>
              <li>
                <Link href="/services/wikipedia-draft-review/">
                  Draft review
                </Link>
              </li>
              <li>
                <Link href="/services/wikipedia-article-improvement/">
                  Article improvement
                </Link>
              </li>
              <li>
                <Link href="/services/wikipedia-deletion-consultation/">
                  Deletion consultation
                </Link>
              </li>
              <li>
                <Link href="/services/source-research/">Source research</Link>
              </li>
            </ul>
          </nav>
          <div className="footer-column">
            <h2>Contact &amp; information</h2>
            <ul>
              <li>
                <Link href="/contact/">Contact ENOCITE</Link>
              </li>
              {siteConfig.contactEmail && (
                <li>
                  <a href={`mailto:${siteConfig.contactEmail}`}>
                    {siteConfig.contactEmail}
                  </a>
                </li>
              )}
              <li>
                <Link href="/how-it-works/">How it works</Link>
              </li>
              <li>
                <Link href="/editorial-standards/">Editorial standards</Link>
              </li>
              <li>
                <Link href="/transparency/">Transparency</Link>
              </li>
              <li>
                <Link href="/privacy-policy/">Privacy policy</Link>
              </li>
              <li>
                <Link href="/terms-of-service/">Terms of service</Link>
              </li>
              <AnalyticsPreferencesButton />
            </ul>
          </div>
        </div>
        <div className="footer-legal">
          <p>
            ENOCITE is an independent consultancy and is not affiliated with,
            endorsed by or officially connected to Wikipedia or the Wikimedia
            Foundation. Editorial decisions remain with Wikipedia&apos;s
            community.
          </p>
          <small>© ENOCITE</small>
        </div>
      </div>
    </footer>
  );
}
