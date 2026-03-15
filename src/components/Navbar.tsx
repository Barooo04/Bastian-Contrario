"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import logoThefork from "../../images/logoThefork.png";

const links = [
  { href: "/", label: "Home" },
  { href: "/prodotti-tipici", label: "Prodotti tipici" },
  { href: "/eventi", label: "Eventi" },
  { href: "/contatti", label: "Contatti" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const isLinkActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "bg-[rgba(97,126,77,0.96)] shadow-lg backdrop-blur-sm"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 text-white sm:px-6 lg:px-8">
          <Link href="/" className="text-lg font-semibold tracking-wide sm:text-2xl">
            Osteria Bastian Contrario
          </Link>

          <div className="hidden items-center gap-4 md:flex">
            <ul className="flex items-center gap-3 sm:gap-4">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                  onClick={() => setMenuOpen(false)}
                    className={`rounded-full px-3 py-1.5 text-base font-medium transition-colors sm:text-lg ${
                      isLinkActive(link.href)
                        ? "bg-[rgba(220,232,212,0.24)] text-[#f4ffe9]"
                        : "text-white hover:text-[#d5e5c9]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href="https://www.thefork.it/ristorante/osteria-del-bastian-contrario-r352449"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white px-4 py-2 text-sm font-semibold text-[#2f4423] transition-colors hover:bg-[#f2f2f2]"
            >
              <Image src={logoThefork} alt="TheFork" width={76} height={18} />
              <span className="inline-flex items-center rounded-full bg-red-600 px-2 py-0.5 text-xs font-bold text-white">
                %
              </span>
            </a>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <a
              href="tel:0583082992"
              className="rounded-full border border-white/80 bg-white px-3 py-1.5 text-xs font-semibold text-[#2f4423]"
            >
              Prenota
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Apri menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/15"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 7H20" stroke="white" strokeWidth="2" strokeLinecap="round" />
                <path d="M4 12H20" stroke="white" strokeWidth="2" strokeLinecap="round" />
                <path d="M4 17H20" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      <div
        className={`fixed inset-0 z-[70] bg-black/45 transition-opacity duration-300 md:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setMenuOpen(false)}
      />
      <aside
        className={`fixed top-0 right-0 z-[80] h-full w-[82%] max-w-[320px] bg-[#2f4423] p-6 text-white shadow-2xl transition-transform duration-300 md:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="mb-8 flex items-center justify-between">
          <p className="text-sm font-semibold tracking-[0.16em] uppercase text-[#becab4]">Menu</p>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Chiudi menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/60"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6L18 18" stroke="white" strokeWidth="2" strokeLinecap="round" />
              <path d="M18 6L6 18" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <nav className="space-y-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`block rounded-xl px-3 py-3 text-base font-medium ${
                isLinkActive(link.href)
                  ? "bg-[rgba(220,232,212,0.18)] text-[#f4ffe9]"
                  : "text-white/95"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </aside>

      <a
        href="https://www.thefork.it/ristorante/osteria-del-bastian-contrario-r352449"
        target="_blank"
        rel="noreferrer"
        className="fixed right-4 bottom-6 z-[60] inline-flex items-center gap-2 rounded-full border border-white/70 bg-white px-5 py-2.5 text-sm font-semibold text-[#2f4423] shadow-lg transition-colors hover:bg-[#f2f2f2] md:hidden"
      >
        <Image src={logoThefork} alt="TheFork" width={72} height={18} />
        <span className="inline-flex items-center rounded-full bg-red-600 px-2 py-0.5 text-xs font-bold text-white">
          %
        </span>
      </a>
    </>
  );
}
