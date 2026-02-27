import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { navLinks, siteConfig } from "../content/siteContent";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="container-shell flex h-20 items-center justify-between">
        <a href="#top" aria-label={`${siteConfig.businessName} home`}>
          <Logo />
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-slate-700 transition hover:text-forest-700"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn-primary hidden md:inline-flex">
          {siteConfig.primaryCta}
        </a>

        <button
          type="button"
          className="inline-flex rounded-md p-2 text-slate-700 transition hover:bg-slate-100 md:hidden"
          aria-label="Toggle mobile menu"
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <nav className="container-shell flex flex-col py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-md px-1 py-3 text-base font-semibold text-slate-700 transition hover:text-forest-700"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}

            <a
              href="#contact"
              className="btn-primary mt-3"
              onClick={() => setMenuOpen(false)}
            >
              {siteConfig.primaryCta}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
