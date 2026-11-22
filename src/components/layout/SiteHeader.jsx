"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { CalBookingButton } from "@/components/shared/CalBookingButton";
import { navigation } from "@/data/site";

const productNavigation = [
  { href: "/products/kids", label: "Kids Apparel" },
  { href: "/products/mens", label: "Menswear" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(() => pathname !== "/");

  useEffect(() => {
    if (!isHome) {
      return;
    }

    const sentinel = document.querySelector("[data-hero-header-sentinel]");
    if (!sentinel) {
      return;
    }

    const observer = new window.IntersectionObserver(
      ([entry]) => {
        setScrolled(!entry.isIntersecting);
      },
      {
        rootMargin: "-80px 0px 0px 0px",
        threshold: 0,
      }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [isHome]);

  return (
    <header
      className={`site-header${isHome ? " site-header--hero" : ""}${scrolled ? " site-header--scrolled" : ""}`}
    >
      <div className="container site-header__inner">
        <Link href="/" className="brand-mark" onClick={() => setOpen(false)}>
          <Image src="/images/osd-logo.png" alt="OSD Apparels logo" width={178} height={66} priority className="brand-mark__logo" />
        </Link>

        <nav className="site-nav">
          {[...navigation.slice(0, 3), ...productNavigation, ...navigation.slice(3)].map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
            <Link className={active ? "site-nav__link site-nav__link--active" : "site-nav__link"} key={item.href} href={item.href}>
              {item.label}
            </Link>
            );
          })}
        </nav>

        <div className="site-header__actions">
          <span className="site-header__divider" aria-hidden="true" />
          <LanguageSwitcher />
          <Link className="button button--gold button--compact" href="/quote">
            Get Quote
          </Link>
          <CalBookingButton className="button button--outline button--compact">Book a Meeting</CalBookingButton>
          <button
            className="menu-toggle"
            onClick={() => setOpen((current) => !current)}
            aria-label="Toggle menu"
            type="button"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="mobile-drawer">
          {[...navigation.slice(0, 3), ...productNavigation, ...navigation.slice(3)].map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link className="button button--gold" href="/quote" onClick={() => setOpen(false)}>
            Request Free Quote
          </Link>
          <CalBookingButton className="button button--outline" onOpen={() => setOpen(false)}>Book a Meeting</CalBookingButton>
        </div>
      ) : null}
    </header>
  );
}
