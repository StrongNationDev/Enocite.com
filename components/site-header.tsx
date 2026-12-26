"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import { navigation, siteConfig } from "@/lib/site-config";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link
          className="brand"
          href="/#home"
          aria-label={`${siteConfig.brandName} home`}
          onClick={() => setMenuOpen(false)}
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

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link className="button header-cta" href="/contact/">
          Request an assessment
        </Link>

        <div className="mobile-menu">
          <button
            className="mobile-menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="menu-icon" aria-hidden="true" />
            <span>{menuOpen ? "Close" : "Menu"}</span>
          </button>
          {menuOpen && (
            <nav
              className="mobile-nav"
              id="mobile-navigation"
              aria-label="Mobile navigation"
            >
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link href="/contact/" onClick={() => setMenuOpen(false)}>
                Request an assessment
              </Link>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
