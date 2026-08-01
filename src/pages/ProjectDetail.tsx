import { Link, Navigate, useParams } from "react-router-dom";
import { FiArrowLeft, FiCheck, FiExternalLink, FiGithub } from "react-icons/fi";
import { projects } from "../data/content";
import Reveal from "../components/ui/Reveal";
import { spawnRipple } from "../lib/ripple";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return <Navigate to="/projects" replace />;

  return (
    <article className="container-max py-16 md:py-24">
      <Reveal effect="fade">
        <Link
          to="/projects"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:text-primary"
        >
          <FiArrowLeft aria-hidden="true" /> Back to projects
        </Link>
      </Reveal>

      {/* Gallery banner */}
      <Reveal effect="scale">
        <div
          className={`relative mb-12 flex aspect-[21/9] items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br ${project.gradient} shadow-neu-lg`}
        >
          <div className="absolute inset-0 bg-noise opacity-50" aria-hidden="true" />
          <h1 className="px-6 text-center text-3xl font-extrabold tracking-tight text-white drop-shadow-lg md:text-5xl">
            {project.title}
          </h1>
        </div>
      </Reveal>

      <div className="grid gap-10 lg:grid-cols-[2fr,1fr]">
        <div className="space-y-10">
          <Reveal effect="mask">
            <section aria-label="Overview">
              <h2 className="mb-3 text-xl font-bold text-ink">Overview</h2>
              <p className="leading-relaxed text-ink-soft">{project.detail}</p>
            </section>
          </Reveal>

          <Reveal effect="clip" delay={0.05}>
            <section aria-label="Key features">
              <h2 className="mb-4 text-xl font-bold text-ink">Key Features</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li key={feature} className="neu-card flex items-start gap-3 !rounded-2xl p-4">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-grad-secondary text-white"
                    >
                      <FiCheck size={13} />
                    </span>
                    <span className="text-sm text-ink-soft">{feature}</span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal effect="blur" delay={0.1}>
            <section aria-label="Challenges and results" className="grid gap-6 md:grid-cols-2">
              <div className="neu-card p-6">
                <h2 className="mb-2 text-lg font-bold text-ink">Challenges</h2>
                <p className="text-sm leading-relaxed text-ink-soft">{project.challenges}</p>
              </div>
              <div className="neu-card p-6">
                <h2 className="mb-2 text-lg font-bold text-ink">Results</h2>
                <p className="text-sm leading-relaxed text-ink-soft">{project.results}</p>
              </div>
            </section>
          </Reveal>
        </div>

        {/* Sidebar */}
        <Reveal effect="right" className="lg:sticky lg:top-28 lg:self-start">
          <aside className="neu-card space-y-6 p-6" aria-label="Project information">
            <div>
              <h2 className="eyebrow mb-3">Status</h2>
              <span className="badge">{project.status}</span>
            </div>
            <div>
              <h2 className="eyebrow mb-3">Technologies</h2>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li key={tech} className="badge">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-3 border-t border-line pt-6">
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" onMouseDown={spawnRipple} className="btn-ghost w-full">
                  <FiGithub aria-hidden="true" /> GitHub Repository
                </a>
              )}
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noreferrer" onMouseDown={spawnRipple} className="btn-primary w-full">
                  <FiExternalLink aria-hidden="true" /> Live Website
                </a>
              )}
            </div>
          </aside>
        </Reveal>
      </div>
    </article>
  );
}
