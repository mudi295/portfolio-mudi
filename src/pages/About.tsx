import { motion } from "framer-motion";
import { FiAward, FiBookOpen, FiMonitor, FiServer, FiDatabase } from "react-icons/fi";
import { achievements, education, extraBadges, profile, skillGroups } from "../data/content";
import Counter from "../components/ui/Counter";
import Reveal from "../components/ui/Reveal";
import SectionHeading from "../components/ui/SectionHeading";
import { Stagger, StaggerItem } from "../components/ui/Stagger";

const groupIcons = { frontend: FiMonitor, backend: FiServer, data: FiDatabase };

function SkillBar({ name, level }: { name: string; level: number }) {
  return (
    <li>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="font-semibold text-ink">{name}</span>
        <span className="font-mono text-xs text-secondary">{level}%</span>
      </div>
      <div
        className="h-2.5 overflow-hidden rounded-full bg-base shadow-neu-inset"
        role="meter"
        aria-valuenow={level}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${name} proficiency`}
      >
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full bg-grad-secondary"
        />
      </div>
    </li>
  );
}

export default function About() {
  return (
    <>
      {/* Biography */}
      <section className="container-max pt-16 md:pt-24" aria-label="Biography">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal effect="left">
            <p className="eyebrow mb-3">Professional Biography</p>
            <h1 className="text-gradient text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
              Crafting Digital Excellence Through Precision &amp; Code.
            </h1>
            <p className="mt-6 leading-relaxed text-ink-soft">
              I&apos;m {profile.name} — an informatics engineering student and full-stack
              developer from {profile.location}. I build web applications that blend
              sophisticated design with robust architecture, from AI-powered health platforms
              to community websites used by real programs across West Java.
            </p>
            <p className="mt-4 leading-relaxed text-ink-soft">
              Beyond code, I lead youth programs as a GenRe West Java ambassador — which
              means every product I build is shaped by real users, real constraints, and a
              habit of shipping things that actually get used.
            </p>
          </Reveal>

          <Stagger className="grid grid-cols-2 gap-5" gap={0.1}>
            {profile.stats.map(({ value, suffix, label }) => (
              <StaggerItem key={label}>
                <div className="neu-card p-6 text-center">
                  <Counter
                    to={value}
                    suffix={suffix}
                    className="text-gradient block text-4xl font-extrabold"
                  />
                  <p className="mt-2 text-sm font-semibold text-ink-soft">{label}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Education & milestones */}
      <section className="container-max py-24" aria-label="Education and milestones">
        <SectionHeading eyebrow="Journey" title="Education & Milestones" />
        <div className="grid gap-6 lg:grid-cols-2">
          {[...education, ...achievements].map((item, i) => (
            <Reveal
              key={item.title}
              effect={i % 2 ? "clip" : "mask"}
              delay={(i % 2) * 0.1}
            >
              <div className="neu-card flex gap-5 p-6 md:p-7">
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-grad-button text-white shadow-neu"
                >
                  {i < education.length ? <FiBookOpen size={20} /> : <FiAward size={20} />}
                </span>
                <div>
                  <h3 className="font-bold text-ink">{item.title}</h3>
                  <p className="mb-2 text-sm font-semibold text-secondary">
                    {item.place} • {item.period}
                  </p>
                  <p className="text-sm leading-relaxed text-ink-soft">{item.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="container-max pb-24" aria-label="Technical skills">
        <SectionHeading
          eyebrow="Expertise Stack"
          title="Technical Capabilities"
          description="The tools I reach for every day — measured honestly against real project experience."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = groupIcons[group.icon];
            return (
              <Reveal key={group.title} effect="rotate" delay={i * 0.1}>
                <div className="neu-card h-full p-7">
                  <div className="mb-6 flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-bold text-ink">{group.title}</h3>
                  </div>
                  <ul className="space-y-5">
                    {group.skills.map((skill) => (
                      <SkillBar key={skill.name} {...skill} />
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10 flex flex-wrap justify-center gap-3" effect="scale" delay={0.15}>
          {extraBadges.map((badge) => (
            <span key={badge} className="glass badge !bg-card/70 shadow-neu">
              {badge}
            </span>
          ))}
        </Reveal>
      </section>
    </>
  );
}
