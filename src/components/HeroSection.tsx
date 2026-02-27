import { ArrowRight, CheckCircle2 } from "lucide-react";
import { siteConfig, trustIndicators } from "../content/siteContent";

export function HeroSection() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-20">
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/hero-backyard-real.jpg"
          alt="Professionally landscaped backyard with pathway lighting and manicured greenery"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/80 via-forest-900/65 to-forest-900/45" />
      </div>

      <div className="container-shell flex min-h-[calc(100svh-5rem)] items-center py-10 sm:py-14 lg:py-16">
        <div className="max-w-4xl">
          <p className="mb-4 inline-flex rounded-full border border-white/35 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-white/90">
            {siteConfig.city}
          </p>

          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-[3.25rem]">
            Fort Collins Landscaping That Makes Your Property Stand Out
          </h1>

          <p className="mt-4 max-w-2xl text-lg text-sage-50 sm:text-xl">
            Professional lawn care, landscape design, and outdoor transformations built to last.
          </p>

          <div className="mt-7 flex flex-wrap gap-4">
            <a href="#contact" className="btn-primary bg-stonewarm-500 hover:bg-stonewarm-600">
              Request a Free Estimate
            </a>

            <a
              href="#portfolio"
              className="btn-secondary border-white/80 bg-white/10 text-white hover:bg-white/20"
            >
              See Our Work
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </div>

          <ul className="mt-6 flex flex-wrap gap-2.5 text-sm text-sage-50">
            {trustIndicators.map((indicator) => (
              <li
                key={indicator}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 backdrop-blur-sm"
              >
                <CheckCircle2 className="h-4 w-4 text-stonewarm-300" />
                {indicator}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
