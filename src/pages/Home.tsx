import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring } from "framer-motion";
import gsap from "gsap";
import {
  FiArrowRight,
  FiDownload,
  FiMail,
  FiZap,
  FiLayers,
  FiSmartphone,
  FiChevronDown,
} from "react-icons/fi";
import { profile, projects, techIcons } from "../data/content";
import MagneticButton from "../components/ui/MagneticButton";
import TypingText from "../components/ui/TypingText";
import Reveal from "../components/ui/Reveal";
import SectionHeading from "../components/ui/SectionHeading";
import ProjectCard from "../components/ui/ProjectCard";
import { Stagger, StaggerItem } from "../components/ui/Stagger";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { spawnRipple } from "../lib/ripple";

const heroBadges = ["Available for Freelance", "Open to Work", "Full Stack Developer"];

const floatingIcons = [
  { idx: 0, className: "left-[6%] top-[18%]" },
  { idx: 1, className: "right-[10%] top-[22%]" },
  { idx: 2, className: "left-[10%] bottom-[24%]" },
  { idx: 3, className: "right-[6%] bottom-[30%]" },
  { idx: 4, className: "left-[22%] top-[8%]" },
  { idx: 5, className: "right-[24%] bottom-[12%]" },
];

const codeLines = [
  "const stack = ['React', 'Laravel', 'ML'];",
  "await ship({ quality: 'premium' });",
  "export default function Hamudi() {",
];

function Hero() {
  const scope = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 20 });
  const py = useSpring(my, { stiffness: 60, damping: 20 });

  // GSAP entrance timeline
  useEffect(() => {
    if (reduced || !scope.current) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-hero-badge]", { y: 24, opacity: 0, stagger: 0.08, duration: 0.6 }, 0.1)
        .from("[data-hero-title]", { y: 48, opacity: 0, duration: 0.9 }, 0.25)
        .from("[data-hero-sub]", { y: 28, opacity: 0, duration: 0.7 }, 0.55)
        .from("[data-hero-cta]", { y: 24, opacity: 0, stagger: 0.1, duration: 0.6 }, 0.75)
        .from("[data-hero-code]", { scale: 0.92, opacity: 0, duration: 0.8 }, 0.9);
    }, scope);
    return () => ctx.revert();
  }, [reduced]);

  const onMouseMove = (e: React.MouseEvent) => {
    if (reduced) return;
    mx.set((e.clientX / window.innerWidth - 0.5) * 24);
    my.set((e.clientY / window.innerHeight - 0.5) * 24);
  };

  return (
    <section
      ref={scope}
      onMouseMove={onMouseMove}
      className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden"
      aria-label="Introduction"
    >
      {/* Slowly rotating abstract rings — pure ambient motion, never still */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-70">
        <span className="absolute h-[36rem] w-[36rem] animate-spin-slow rounded-full border border-dashed border-secondary/20 md:h-[44rem] md:w-[44rem]" />
        <span className="absolute h-[26rem] w-[26rem] animate-spin-slow-reverse rounded-full border border-accent/25 md:h-[32rem] md:w-[32rem]" />
        <span className="absolute h-[18rem] w-[18rem] animate-spin-slow rounded-[40%] border border-primary/10 [animation-duration:70s] md:h-[22rem] md:w-[22rem]" />
      </div>

      {/* Floating tech icons with mouse parallax */}
      <motion.div style={{ x: px, y: py }} className="absolute inset-0" aria-hidden="true">
        {floatingIcons.map(({ idx, className }, i) => {
          const { icon: Icon, label } = techIcons[idx];
          return (
            <span
              key={label}
              className={`absolute hidden h-14 w-14 items-center justify-center rounded-2xl bg-card text-secondary shadow-neu md:flex ${className} ${
                i % 2 ? "animate-float-slow" : "animate-float"
              }`}
            >
              <Icon size={24} />
            </span>
          );
        })}
      </motion.div>

      <div className="container-max relative py-20 text-center">
        {/* Animated badges */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
          {heroBadges.map((badge, i) => (
            <span key={badge} data-hero-badge className="glass badge !bg-card/70 shadow-neu">
              {i === 0 && (
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary" />
                </span>
              )}
              {badge}
            </span>
          ))}
        </div>

        <h1
          data-hero-title
          className="mx-auto max-w-4xl text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Hi, I&apos;m <span className="text-gradient">{profile.name}</span>
          <span className="mt-4 block text-2xl font-bold text-ink-soft sm:text-3xl md:text-4xl">
            <TypingText
              phrases={[
                "Building Modern Websites",
                "Crafting Web Applications",
                "Engineering with Precision",
              ]}
            />
          </span>
        </h1>

        <p data-hero-sub className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
          {profile.tagline}
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton>
            <Link to="/projects" data-hero-cta onMouseDown={spawnRipple} className="btn-primary">
              View Projects <FiArrowRight aria-hidden="true" />
            </Link>
          </MagneticButton>
          <MagneticButton>
            <a href="/resume.pdf" download data-hero-cta onMouseDown={spawnRipple} className="btn-ghost">
              <FiDownload aria-hidden="true" /> Download Resume
            </a>
          </MagneticButton>
          <MagneticButton>
            <Link to="/services#contact" data-hero-cta onMouseDown={spawnRipple} className="btn-ghost">
              <FiMail aria-hidden="true" /> Contact Me
            </Link>
          </MagneticButton>
        </div>

        {/* Animated code snippet */}
        <div
          data-hero-code
          className="glass mx-auto mt-14 w-full max-w-md rounded-2xl p-5 text-left shadow-neu"
        >
          <div className="mb-3 flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-secondary/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-accent/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-primary/40" />
          </div>
          <pre className="overflow-x-auto font-mono text-xs leading-6 text-primary md:text-sm">
            {codeLines.map((line, i) => (
              <motion.code
                key={line}
                className="block"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 + i * 0.3, duration: 0.5 }}
              >
                {line}
              </motion.code>
            ))}
          </pre>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-secondary/60"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-line">
          <span className="absolute inset-x-0 top-0 h-full w-full origin-top animate-scroll-line bg-gradient-to-b from-accent to-transparent" />
        </span>
        <motion.span
          animate={reduced ? undefined : { y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
        >
          <FiChevronDown size={18} />
        </motion.span>
      </div>
    </section>
  );
}

function TechMarquee() {
  return (
    <section aria-label="Technologies I use" className="relative py-6">
      <div className="glass overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee gap-12 pr-12 motion-reduce:animate-none">
          {[...techIcons, ...techIcons].map(({ icon: Icon, label }, i) => (
            <span
              key={`${label}-${i}`}
              className="flex items-center gap-2.5 text-sm font-semibold text-ink-soft"
            >
              <Icon className="text-secondary" size={20} aria-hidden="true" />
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

const features = [
  {
    icon: FiZap,
    title: "High Performance",
    description:
      "Optimization is not an afterthought — it's baked into every line of code I write.",
  },
  {
    icon: FiLayers,
    title: "Modern Stack",
    description:
      "React, Laravel, TypeScript, and machine learning tooling to build future-proof solutions.",
  },
  {
    icon: FiSmartphone,
    title: "Responsive First",
    description:
      "Seamless experiences across all devices, from budget phones to high-resolution desktops.",
  },
];

export default function Home() {
  const featured = projects.slice(0, 3);
  return (
    <>
      <Hero />
      <TechMarquee />

      {/* Feature highlights */}
      <section className="container-max py-20" aria-label="What I focus on">
        <Stagger className="grid gap-6 md:grid-cols-3" gap={0.12}>
          {features.map(({ icon: Icon, title, description }) => (
            <StaggerItem key={title}>
              <div className="neu-card group h-full p-8">
                <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-grad-button text-white shadow-neu transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-3">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <h3 className="mb-2 text-lg font-bold text-ink">{title}</h3>
                <p className="text-sm leading-relaxed text-ink-soft">{description}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Featured work */}
      <section className="container-max pb-20" aria-label="Featured projects">
        <SectionHeading
          eyebrow="Selected Work"
          title="Featured Projects"
          description="A taste of what I've been building — from AI-powered health platforms to community websites shipped to production."
        />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, i) => (
            <Reveal
              key={project.slug}
              effect={(["mask", "scale", "clip"] as const)[i % 3]}
              delay={i * 0.1}
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 text-center" effect="scale" delay={0.2}>
          <MagneticButton className="inline-block">
            <Link to="/projects" onMouseDown={spawnRipple} className="btn-primary">
              Explore All Projects <FiArrowRight aria-hidden="true" />
            </Link>
          </MagneticButton>
        </Reveal>
      </section>
    </>
  );
}
