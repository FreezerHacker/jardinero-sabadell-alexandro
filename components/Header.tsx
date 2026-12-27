"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { Icon } from "./Icon";
import { fullAddress, mailHref, nav, site, telHref } from "@/lib/site";
import { services } from "@/lib/services";

export function Header() {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(false);
  const pathname = usePathname();
  const subRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    setOpen(false);
    setSub(false);
  }, [pathname]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (subRef.current && !subRef.current.contains(e.target as Node)) setSub(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSub(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const isServicePage = pathname === "/servicios" || services.some((s) => pathname === `/servicios/${s.slug}`);

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="wrap topbar-inner">
          <ul className="topbar-list">
            <li><Icon name="pin" /> {fullAddress}</li>
            <li><Icon name="clock" /> {site.hoursShort} <span className="topbar-urgent">Urgencias de árboles 24 h</span></li>
            <li className="topbar-mail">
              <Icon name="mail" /> <a href={mailHref}>{site.email}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="navbar">
        <div className="wrap navbar-inner">
          <Link href="/" className="navbar-logo" aria-label={`${site.name}, inicio`}>
            <Logo />
          </Link>
          <nav aria-label="Principal" id="menu" className={`main-nav ${open ? "is-open" : ""}`}>
            <ul>
              {nav.map((item) =>
                item.href === "/servicios" ? (
                  <li key={item.href} className="has-sub" ref={subRef}>
                    <div className="sub-trigger">
                      <Link href="/servicios" aria-current={isServicePage ? "page" : undefined}>
                        Servicios
                      </Link>
                      <button
                        type="button"
                        className="sub-toggle"
                        aria-expanded={sub}
                        aria-controls="submenu-servicios"
                        onClick={() => setSub((v) => !v)}
                      >
                        <span className="sr-only">Mostrar servicios</span>
                        <svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
                      </button>
                    </div>
                    <ul id="submenu-servicios" className={`submenu ${sub ? "is-open" : ""}`}>
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link href={`/servicios/${s.slug}`}>{s.menuName}</Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={
                        (item.href === "/" ? pathname === "/" : pathname.startsWith(item.href))
                          ? "page"
                          : undefined
                      }
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
          <a href={telHref} className="navbar-call">
            <span className="navbar-call-icon"><Icon name="phone" /></span>
            <span className="navbar-call-text">
              <span>Llámanos</span>
              <strong>{site.phoneDisplay}</strong>
            </span>
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
            <span className="menu-bars" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
