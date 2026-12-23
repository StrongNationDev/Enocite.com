"use client";

import Link from "next/link";
import { useState } from "react";
import { navigation, siteConfig } from "@/lib/site-config";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link
          className="brand"
          href="#home"
          aria-label={`${siteConfig.brandName} home`}
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-mark" aria-hidden="true">
            E
          </span>
          <span>
            <span className="brand-name">{siteConfig.brandName}</span>
            <span className="brand-descriptor">{siteConfig.descriptor}</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link className="button header-cta" href="#contact">
          Request an assessment
        </Link>

        <div className="mobile-menu">
          <button
            className="mobile-menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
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
              <Link href="#contact" onClick={() => setMenuOpen(false)}>
                Request an assessment
              </Link>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
