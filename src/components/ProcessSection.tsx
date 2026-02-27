import { DraftingCompass, FileText, Hammer, MapPinned, type LucideIcon } from "lucide-react";
import { processSteps, type ProcessIconKey } from "../content/siteContent";

const iconMap: Record<ProcessIconKey, LucideIcon> = {
  fileText: FileText,
  mapPinned: MapPinned,
  compass: DraftingCompass,
  hammer: Hammer
};

export function ProcessSection() {
  return (
    <section id="process" className="scroll-mt-28 bg-slate-50 py-20 sm:py-24">
      <div className="container-shell">
        <p className="section-eyebrow">Our Process</p>
        <h2 className="max-w-2xl text-3xl font-extrabold sm:text-4xl">
          A Clear, Four-Step Process That Keeps Your Project on Track
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {processSteps.map((step, index) => {
            const Icon = iconMap[step.icon];

            return (
              <article
                key={step.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-forest-100 text-forest-700">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-semibold text-slate-500">Step {index + 1}</span>
                </div>

                <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 text-slate-600">{step.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
