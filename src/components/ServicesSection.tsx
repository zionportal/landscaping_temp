import {
  ArrowRight,
  Layers3,
  PenTool,
  Scissors,
  Shovel,
  Sprout,
  Wind,
  type LucideIcon
} from "lucide-react";
import { services, type ServiceIconKey } from "../content/siteContent";

const iconMap: Record<ServiceIconKey, LucideIcon> = {
  sprout: Sprout,
  penTool: PenTool,
  shovel: Shovel,
  wind: Wind,
  scissors: Scissors,
  layers: Layers3
};

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-28 bg-white py-20 sm:py-24">
      <div className="container-shell">
        <p className="section-eyebrow">Services</p>
        <h2 className="max-w-2xl text-3xl font-extrabold sm:text-4xl">
          Complete Landscaping Services for Homes Across Fort Collins
        </h2>
        <p className="mt-4 max-w-3xl text-lg text-slate-600">
          From weekly maintenance to full landscape transformations, GreenStone delivers
          professional outdoor services focused on long-term value and curb appeal.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon];

            return (
              <article
                key={service.title}
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-elevated"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-forest-100 text-forest-700">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mt-5 text-xl font-bold">{service.title}</h3>
                <p className="mt-3 flex-1 text-slate-600">{service.description}</p>

                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center text-sm font-semibold text-forest-700 transition group-hover:text-forest-800"
                >
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
