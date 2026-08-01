import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiArrowUpRight } from "react-icons/fi";
import TiltCard from "./TiltCard";
import { spawnRipple } from "../../lib/ripple";
import type { Project } from "../../data/content";

const statusStyle: Record<Project["status"], string> = {
  Live: "bg-accent/20 text-primary",
  "In Development": "bg-secondary/15 text-secondary",
  Completed: "bg-primary/10 text-primary",
};

/** Premium neumorphic project card: 3D tilt, glowing gradient border, light-reflection
 *  sweep, animated tech badges, and buttons that slide up into view on hover. */
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <TiltCard className="group h-full [perspective:1000px]">
      {/* Gradient border wrapper — glows and thickens on hover */}
      <div className="relative h-full rounded-3xl bg-gradient-to-br from-white/60 via-line to-accent/40 p-px transition-all duration-500 group-hover:from-secondary/60 group-hover:to-accent/90 group-hover:shadow-glow">
        <article className="relative flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-1px)] bg-card shadow-neu transition-shadow duration-500 group-hover:shadow-neu-lg">
          {/* Thumbnail */}
          <Link
            to={`/projects/${project.slug}`}
            className="relative block aspect-[16/10] overflow-hidden"
            aria-label={`View details of ${project.title}`}
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${project.gradient} transition-transform duration-700 ease-out group-hover:scale-110`}
            />
            <div className="absolute inset-0 bg-noise opacity-60" />
            <span className="card-shine" aria-hidden="true" />
            <span className="absolute inset-0 flex items-center justify-center px-6 text-center text-2xl font-extrabold tracking-tight text-white/90 drop-shadow-lg">
              {project.title}
            </span>
            {/* Glass overlay on hover */}
            <span className="glass absolute inset-x-4 bottom-4 flex translate-y-6 items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold text-primary opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              View case study <FiArrowUpRight aria-hidden="true" />
            </span>
          </Link>

          {/* Body */}
          <div className="flex flex-1 flex-col gap-4 p-6">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg font-bold text-ink">{project.title}</h3>
              <span className={`badge shrink-0 ${statusStyle[project.status]}`}>
                {project.status}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-ink-soft">{project.description}</p>

            {/* Tech badges — stagger in on hover */}
            <motion.ul
              className="flex flex-wrap gap-2"
              aria-label="Technology stack"
              initial="rest"
              whileHover="hover"
              animate="rest"
            >
              {project.stack.slice(0, 4).map((tech, i) => (
                <motion.li
                  key={tech}
                  className="badge"
                  variants={{
                    rest: { y: 0, opacity: 1 },
                    hover: {
                      y: [-1, -3, 0],
                      transition: { delay: i * 0.05, duration: 0.35, ease: "easeOut" },
                    },
                  }}
                >
                  {tech}
                </motion.li>
              ))}
            </motion.ul>

            {/* Actions — slide up into place on hover */}
            <div className="mt-auto flex translate-y-2 items-center gap-3 pt-2 opacity-90 transition-all duration-400 ease-out group-hover:translate-y-0 group-hover:opacity-100">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  onMouseDown={spawnRipple}
                  className="btn-ghost !px-4 !py-2 text-xs"
                >
                  <FiGithub aria-hidden="true" /> GitHub
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  onMouseDown={spawnRipple}
                  className="btn-primary !px-4 !py-2 text-xs"
                >
                  <FiExternalLink aria-hidden="true" /> Live Demo
                </a>
              )}
              <Link
                to={`/projects/${project.slug}`}
                className="ml-auto text-xs font-semibold text-secondary underline-offset-4 hover:underline"
              >
                Details
              </Link>
            </div>
          </div>
        </article>
      </div>
    </TiltCard>
  );
}
