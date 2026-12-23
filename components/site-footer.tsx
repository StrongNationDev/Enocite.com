import Link from "next/link";
import { navigation, siteConfig } from "@/lib/site-config";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-about">
            <Link
              className="brand brand--footer"
              href="#home"
              aria-label={`${siteConfig.brandName} home`}
            >
              <span className="brand-mark" aria-hidden="true">
                E
              </span>
              <span>
                <span className="brand-name">{siteConfig.brandName}</span>
                <span className="brand-descriptor">{siteConfig.descriptor}</span>
              </span>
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
                <Link href="#services">Notability assessment</Link>
              </li>
              <li>
                <Link href="#services">Source research</Link>
              </li>
              <li>
                <Link href="#services">Article drafting and editing</Link>
              </li>
              <li>
                <Link href="#services">Draft and AfD review</Link>
              </li>
            </ul>
          </nav>
          <div className="footer-column">
            <h2>Contact &amp; policies</h2>
            <ul>
              <li>
                <Link href="#contact">Contact ENOCITE</Link>
              </li>
              {siteConfig.contactEmail && (
                <li>
                  <a href={`mailto:${siteConfig.contactEmail}`}>
                    {siteConfig.contactEmail}
                  </a>
                </li>
              )}
              <li>Privacy policy — to be prepared</li>
              <li>Terms of service — to be prepared</li>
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
