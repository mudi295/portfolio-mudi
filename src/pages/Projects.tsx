import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiBriefcase } from "react-icons/fi";
import { experience, projects } from "../data/content";
import ProjectCard from "../components/ui/ProjectCard";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";
import { spawnRipple } from "../lib/ripple";

const filters = ["All", "Full Stack", "UI/UX"] as const;
type Filter = (typeof filters)[number];

export default function Projects() {
  const [active, setActive] = useState<Filter>("All");

  const visible = useMemo(
    () =>
      active === "All"
        ? projects
        : projects.filter((p) => p.category === active || p.tags.includes(active as never)),
    [active],
  );

  return (
    <>
      <section className="container-max pt-16 md:pt-24" aria-label="Projects">
        <SectionHeading
          eyebrow="Portfolio"
          title="Crafted Experiences"
          description="A curated selection of digital products, technical experiments, and professional journeys spanning Full Stack Development and Intelligent Systems."
        />

        {/* Filter pills */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-12 flex flex-wrap justify-center gap-3"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              role="tab"
              aria-selected={active === filter}
              onClick={() => setActive(filter)}
              onMouseDown={spawnRipple}
              className={`relative overflow-hidden rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent active:scale-95 ${
                active === filter ? "text-white" : "bg-card text-ink-soft shadow-neu hover:text-primary"
              }`}
            >
              {active === filter && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-xl bg-grad-button shadow-neu"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">{filter}</span>
            </button>
          ))}
        </div>

        {/* Cards */}
        <motion.div layout className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Professional journey timeline */}
      <section className="container-max py-24" aria-label="Professional journey">
        <SectionHeading
          eyebrow="Experience"
          title="Professional Journey"
          description="Roles and responsibilities that shaped how I build — in code and in community."
        />
        <ol className="relative mx-auto max-w-3xl border-l-2 border-line pl-8 md:pl-12">
          {experience.map((item, i) => (
            <Reveal key={item.title} effect={i % 2 ? "right" : "left"} delay={i * 0.08}>
              <li className="relative mb-10 last:mb-0">
                <span
                  aria-hidden="true"
                  className="absolute -left-[3.35rem] top-1 flex h-9 w-9 items-center justify-center rounded-full bg-card text-secondary shadow-neu md:-left-[4.35rem]"
                >
                  <FiBriefcase size={15} />
                </span>
                <div className="neu-card p-6 md:p-8">
                  <p className="eyebrow mb-2">{item.period}</p>
                  <h3 className="text-lg font-bold text-ink">{item.title}</h3>
                  <p className="mb-3 text-sm font-semibold text-secondary">{item.place}</p>
                  <p className="text-sm leading-relaxed text-ink-soft">{item.description}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>
    </>
  );
}
