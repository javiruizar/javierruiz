"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { navLinks } from "@/content/site";
import { landingPages } from "@/content/landing-pages";

const servicePages = Object.values(landingPages).map((p) => ({ href: `/${p.slug}`, label: p.shortName }));
const sectionLinks = navLinks.filter((link) => link.href !== "/#servicios");

/**
 * Desplaza a un ancla de la página actual en lugar de dejarlo en manos del router:
 * Next no vuelve a desplazar si la URL ya lleva ese mismo #hash.
 * `anyPage`: el ancla vale en cualquier página que la tenga (el formulario #contacto
 * existe en la home y en las páginas de servicio).
 */
function scrollToHash(e: MouseEvent<HTMLAnchorElement>, href: string, pathname: string, anyPage = false) {
  const [path, hash] = href.split("#");
  if (!hash || (!anyPage && (path || "/") !== pathname)) return;
  const target = document.getElementById(hash);
  if (!target) return;
  e.preventDefault();
  target.scrollIntoView();
  history.replaceState(history.state, "", `#${hash}`);
}

/** Barra de navegación fija con efecto blur, desplegable de servicios y menú móvil */
export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen && !servicesOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setServicesOpen(false);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!servicesRef.current?.contains(e.target as Node)) setServicesOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [mobileOpen, servicesOpen]);

  const onSectionClick = (href: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    setMobileOpen(false);
    scrollToHash(e, href, pathname);
  };
  const onContactClick = (e: MouseEvent<HTMLAnchorElement>) => {
    setMobileOpen(false);
    scrollToHash(e, "/#contacto", pathname, true);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen ? "nav-blur" : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16"
        aria-label="Navegación principal"
      >
        <Link href="/" className="flex items-center gap-2 group" aria-label="Javier Ruiz — Inicio">
          <span
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
            style={{ background: "linear-gradient(135deg, #2563eb, #0891b2)" }}
            aria-hidden="true"
          >
            JR
          </span>
          <span className="font-semibold text-white text-sm tracking-tight group-hover:opacity-80 transition-opacity">
            Javier Ruiz
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          <li ref={servicesRef} className="relative">
            <button
              type="button"
              className="nav-link inline-flex items-center gap-1 cursor-pointer"
              aria-expanded={servicesOpen}
              aria-controls="menu-servicios"
              onClick={() => setServicesOpen((open) => !open)}
            >
              Servicios
              <ChevronDown
                size={14}
                className={`transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
            {servicesOpen && (
              <ul
                id="menu-servicios"
                className="absolute left-1/2 -translate-x-1/2 top-full mt-3 min-w-60 nav-blur rounded-xl border border-white/10 p-2 shadow-xl"
              >
                {servicePages.map((page) => (
                  <li key={page.href}>
                    <Link
                      href={page.href}
                      aria-current={pathname === page.href ? "page" : undefined}
                      onClick={() => setServicesOpen(false)}
                      className="block rounded-lg px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      {page.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
          {sectionLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="nav-link" onClick={onSectionClick(link.href)}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/#contacto"
          className="hidden md:inline-flex btn-primary text-sm py-2.5 px-5"
          onClick={onContactClick}
        >
          Auditoría gratuita
          <ArrowRight size={14} aria-hidden="true" />
        </Link>

        <button
          type="button"
          className="md:hidden p-2 rounded-lg text-gray-300 hover:text-white transition-colors"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={mobileOpen}
          aria-controls="menu-movil"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {mobileOpen && (
        <div id="menu-movil" className="md:hidden border-t border-white/10 max-h-[calc(100svh-4rem)] overflow-y-auto">
          <ul className="px-6 py-4 flex flex-col gap-1">
            <li className="pt-1 pb-1 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--color-subtle)" }}>
              Servicios
            </li>
            {servicePages.map((page) => (
              <li key={page.href}>
                <Link
                  href={page.href}
                  aria-current={pathname === page.href ? "page" : undefined}
                  className="block py-2 pl-3 text-gray-300 hover:text-white font-medium transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {page.label}
                </Link>
              </li>
            ))}
            <li className="my-2 border-t border-white/10" aria-hidden="true" />
            {sectionLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block py-2 text-gray-300 hover:text-white font-medium transition-colors"
                  onClick={onSectionClick(link.href)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/#contacto" className="btn-primary w-full justify-center mt-2" onClick={onContactClick}>
                Solicitar auditoría gratuita
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
