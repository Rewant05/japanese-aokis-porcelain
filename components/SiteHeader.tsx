"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems } from "@/lib/navigation";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled || open ? "nav-glass" : "border-transparent bg-transparent"
      }`}
    >
      <nav className="section-shell flex h-20 items-center justify-between">
        <Link href="/" className="group flex items-center gap-3" aria-label="AOKI PORCELAIN home">
          <span className="grid size-10 place-items-center rounded-full border border-oldGold/50 bg-porcelain text-[11px] font-semibold text-indigoInk shadow-sm">
            AP
          </span>
          <span className="leading-none">
            <span className="block font-serif text-xl text-indigoInk">
              AOKI
            </span>
            <span className="block text-[10px] font-bold text-kilnRed">
              PORCELAIN
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.slice(1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm transition-colors hover:text-kilnRed ${
                pathname === item.href ? "text-kilnRed" : "text-sumi"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <Link
          href="/contact"
          className="hidden rounded-full border border-indigoInk/15 bg-indigoInk px-5 py-2.5 text-sm font-semibold text-white shadow-porcelain transition hover:bg-cobalt lg:inline-flex"
        >
          プライベートビューイング
        </Link>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-full border border-indigoInk/15 bg-white/70 text-indigoInk shadow-sm lg:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <div
        className={`lg:hidden ${
          open
            ? "pointer-events-auto max-h-[calc(100vh-5rem)] opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
        } overflow-hidden transition-all duration-500`}
      >
        <div className="section-shell pb-6">
          <div className="rounded-[8px] border border-indigoInk/10 bg-porcelain/95 p-3 shadow-editorial">
            {navItems.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between border-b border-indigoInk/10 px-3 py-3 text-base last:border-b-0 ${
                  pathname === item.href ? "text-kilnRed" : "text-indigoInk"
                }`}
                style={{ transitionDelay: `${index * 35}ms` }}
              >
                {item.label}
                <span className="h-px w-8 bg-oldGold/50" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
