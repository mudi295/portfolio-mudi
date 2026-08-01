import { useState, type FormEvent } from "react";
import {
  FiMonitor,
  FiServer,
  FiLayers,
  FiShare2,
  FiPenTool,
  FiDatabase,
  FiMail,
  FiMapPin,
  FiSend,
  FiCheckCircle,
} from "react-icons/fi";
import { profile, services } from "../data/content";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";
import { Stagger, StaggerItem } from "../components/ui/Stagger";
import { spawnRipple } from "../lib/ripple";

const serviceIcons = {
  frontend: FiMonitor,
  backend: FiServer,
  fullstack: FiLayers,
  api: FiShare2,
  uiux: FiPenTool,
  database: FiDatabase,
} as const;

function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const subject = encodeURIComponent(String(data.get("subject") || "Project inquiry"));
    const body = encodeURIComponent(
      `Hi Hamudi,\n\n${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="neu-card flex flex-col items-center gap-4 p-10 text-center" role="status">
        <FiCheckCircle size={44} className="text-secondary" aria-hidden="true" />
        <h3 className="text-lg font-bold text-ink">Your email app is opening</h3>
        <p className="text-sm text-ink-soft">
          Finish sending the message there — I&apos;ll reply as soon as I can.
        </p>
        <button type="button" onClick={() => setSent(false)} onMouseDown={spawnRipple} className="btn-ghost">
          Write another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="neu-card space-y-5 p-7 md:p-9" aria-label="Contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-ink">
            Your Name
          </label>
          <input id="name" name="name" required autoComplete="name" className="neu-input" placeholder="Full name" />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-ink">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="neu-input"
            placeholder="you@example.com"
          />
        </div>
      </div>
      <div>
        <label htmlFor="subject" className="mb-1.5 block text-sm font-semibold text-ink">
          Subject
        </label>
        <input id="subject" name="subject" required className="neu-input" placeholder="What's this about?" />
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-ink">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="neu-input resize-none"
          placeholder="Tell me about your project…"
        />
      </div>
      <button type="submit" onMouseDown={spawnRipple} className="btn-primary w-full sm:w-auto">
        Send Message <FiSend aria-hidden="true" />
      </button>
    </form>
  );
}

export default function Services() {
  return (
    <>
      <section className="container-max pt-16 md:pt-24" aria-label="Services">
        <SectionHeading
          eyebrow="What I Do"
          title="Expert Solutions"
          description="Crafting digital experiences through precise frontend engineering and robust backend architectures."
        />
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" gap={0.08}>
          {services.map(({ icon, title, description }) => {
            const Icon = serviceIcons[icon];
            return (
              <StaggerItem key={title}>
                <div className="neu-card group h-full p-7">
                  <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary/10 p-3.5 text-secondary transition-all duration-500 group-hover:bg-grad-button group-hover:text-white group-hover:shadow-glow">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mb-2 font-bold text-ink">{title}</h3>
                  <p className="text-sm leading-relaxed text-ink-soft">{description}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </section>

      {/* Contact */}
      <section id="contact" className="container-max scroll-mt-28 py-24" aria-label="Contact">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Let's Connect"
          description="Have a project in mind or just want to chat? Reach out through any of these channels."
        />
        <div className="grid gap-8 lg:grid-cols-[1fr,1.6fr]">
          <Reveal effect="left" className="space-y-5">
            <a
              href={`mailto:${profile.email}`}
              className="neu-card flex items-center gap-4 p-6 transition-transform hover:-translate-y-1"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-grad-button text-white shadow-neu">
                <FiMail size={20} aria-hidden="true" />
              </span>
              <span>
                <span className="block font-bold text-ink">Email Me</span>
                <span className="text-sm text-ink-soft">{profile.email}</span>
              </span>
            </a>
            <div className="neu-card flex items-center gap-4 p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
                <FiMapPin size={20} aria-hidden="true" />
              </span>
              <span>
                <span className="block font-bold text-ink">Location</span>
                <span className="text-sm text-ink-soft">{profile.location}</span>
              </span>
            </div>
            <div className="neu-card p-6">
              <p className="eyebrow mb-2">Availability</p>
              <p className="text-sm leading-relaxed text-ink-soft">
                Currently open for freelance projects, internships, and collaborations — web
                applications, dashboards, and AI-powered products.
              </p>
            </div>
          </Reveal>
          <Reveal effect="right">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
