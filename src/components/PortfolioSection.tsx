import { portfolioProjects } from "../content/siteContent";

export function PortfolioSection() {
  return (
    <section id="portfolio" className="scroll-mt-28 bg-white py-20 sm:py-24">
      <div className="container-shell">
        <p className="section-eyebrow">Portfolio</p>
        <h2 className="max-w-2xl text-3xl font-extrabold sm:text-4xl">
          Recent Outdoor Transformations in and Around Fort Collins
        </h2>
        <p className="mt-4 max-w-3xl text-lg text-slate-600">
          Explore project snapshots including before-and-after upgrades, paver patios, new sod
          installs, and custom garden bed improvements.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {portfolioProjects.map((project) => (
            <figure key={project.title} className="group relative overflow-hidden rounded-2xl">
              <img
                src={project.image}
                alt={project.alt}
                className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
              />

              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/85 to-transparent p-5 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage-200">
                  {project.category}
                </p>
                <p className="mt-1 text-lg font-bold">{project.title}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
