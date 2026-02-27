import { Check } from "lucide-react";
import { aboutHighlights } from "../content/siteContent";

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-28 bg-sage-50 py-20 sm:py-24">
      <div className="container-shell grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="section-eyebrow">About GreenStone</p>
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            A Landscaping Team That Cares About Your Property
          </h2>

          <p className="mt-5 text-lg text-slate-700">
            We are a local crew built around craftsmanship, communication, and dependable
            scheduling. Every property gets a thoughtful approach that protects your investment and
            improves how your outdoor space looks and feels.
          </p>

          <ul className="mt-6 space-y-3">
            {aboutHighlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-3 text-slate-700">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest-100 text-forest-700">
                  <Check className="h-4 w-4" />
                </span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <a href="#contact" className="btn-primary mt-8">
            Request a Free Estimate
          </a>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-elevated">
          <img
            src="/images/about-landscape-real.jpg"
            alt="Residential landscape pathway with trimmed hedges and flowering plants"
            className="h-full min-h-[320px] w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
