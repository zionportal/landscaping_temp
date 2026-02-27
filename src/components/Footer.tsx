import { navLinks, siteConfig } from "../content/siteContent";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-8">
      <div className="container-shell flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo className="h-10 w-auto" />
          <p className="mt-2 text-sm text-slate-600">Serving {siteConfig.serviceArea}</p>
        </div>

        <nav className="flex flex-wrap gap-4 text-sm font-semibold text-slate-600">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-forest-700">
              {link.label}
            </a>
          ))}
        </nav>

        <p className="text-sm text-slate-500">
          {new Date().getFullYear()} {siteConfig.businessName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
