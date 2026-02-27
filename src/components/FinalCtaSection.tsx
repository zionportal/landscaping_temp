import { PhoneCall } from "lucide-react";
import { siteConfig } from "../content/siteContent";

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-forest-800 to-forest-700 py-16 sm:py-20">
      <div className="absolute inset-0 bg-organic-glow" aria-hidden="true" />

      <div className="container-shell relative text-center">
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Ready for a Yard You Love?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-sage-100">
          Partner with GreenStone Landscaping for a cleaner, healthier, and more beautiful outdoor
          space.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-forest-800 transition hover:bg-slate-100"
          >
            Request Your Free Estimate
          </a>

          <a
            href={siteConfig.phoneHref}
            className="inline-flex items-center justify-center rounded-full border border-white px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            <PhoneCall className="mr-2 h-4 w-4" />
            Call {siteConfig.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
