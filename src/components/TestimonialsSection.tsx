import { Quote, Star } from "lucide-react";
import { testimonials } from "../content/siteContent";

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="scroll-mt-28 bg-forest-950 py-20 sm:py-24">
      <div className="container-shell">
        <p className="mb-3 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-sage-200">
          Testimonials
        </p>
        <h2 className="max-w-2xl text-3xl font-extrabold text-white sm:text-4xl">
          Trusted by Homeowners Across Fort Collins
        </h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center gap-2 text-stonewarm-300">
                <Quote className="h-4 w-4" />
                <div className="flex items-center gap-1" aria-label="5 star review">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </div>
              </div>

              <p className="mt-4 text-sage-50">"{item.quote}"</p>
              <p className="mt-5 text-sm font-semibold text-white">{item.name}</p>
              <p className="text-sm text-sage-300">{item.neighborhood}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
