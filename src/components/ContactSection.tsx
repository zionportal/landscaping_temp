import { useState } from "react";
import { Mail, MapPin, PhoneCall } from "lucide-react";
import { siteConfig } from "../content/siteContent";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="scroll-mt-28 bg-white py-20 sm:py-24">
      <div className="container-shell grid gap-10 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="section-eyebrow">Contact</p>
          <h2 className="text-3xl font-extrabold sm:text-4xl">Get Started With a Free Estimate</h2>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            Tell us about your project and we will follow up quickly to schedule your property
            walkthrough.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-semibold text-slate-700">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-forest-500"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="email" className="mb-1 block text-sm font-semibold text-slate-700">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-forest-500"
                />
              </div>

              <div>
                <label htmlFor="phone" className="mb-1 block text-sm font-semibold text-slate-700">
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-forest-500"
                />
              </div>
            </div>

            <div>
              <label htmlFor="details" className="mb-1 block text-sm font-semibold text-slate-700">
                Project Details
              </label>
              <textarea
                id="details"
                name="details"
                rows={5}
                required
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-forest-500"
              />
            </div>

            <button type="submit" className="btn-primary w-full sm:w-auto">
              Get My Free Estimate
            </button>

            {submitted && (
              <p className="text-sm font-semibold text-forest-700">
                Thanks! Your request was received. A GreenStone team member will contact you soon.
              </p>
            )}
          </form>
        </div>

        <aside className="rounded-2xl border border-slate-200 bg-sage-50 p-6 sm:p-8">
          <h3 className="text-2xl font-bold">Service Area</h3>
          <p className="mt-3 text-slate-700">{siteConfig.serviceArea}</p>

          <div className="mt-8 space-y-4 text-slate-700">
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 text-forest-700" />
              Locally owned and operated in {siteConfig.shortCity}
            </p>
            <p className="flex items-start gap-3">
              <PhoneCall className="mt-0.5 h-5 w-5 text-forest-700" />
              <a href={siteConfig.phoneHref} className="font-semibold text-forest-800 hover:underline">
                {siteConfig.phoneDisplay}
              </a>
            </p>
            <p className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 text-forest-700" />
              hello@greenstonelandscaping.com
            </p>
          </div>

          <div className="mt-8 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
            Typical response time: within one business day.
          </div>
        </aside>
      </div>
    </section>
  );
}
