import { Link } from "react-router-dom";
import { FiGithub, FiLinkedin, FiInstagram, FiMail, FiArrowUp } from "react-icons/fi";
import { profile } from "../../data/content";
import { spawnRipple } from "../../lib/ripple";

const socialIcons = [FiGithub, FiLinkedin, FiInstagram];

export default function Footer() {
  return (
    <footer className="glass relative z-10 mt-24 border-t border-line">
      <div className="container-max flex flex-col items-center justify-between gap-6 py-10 md:flex-row">
        <div className="text-center md:text-left">
          <p className="text-base font-extrabold text-primary">Muhamad Hamudi</p>
          <p className="mt-1 text-sm text-ink-soft">
            © {new Date().getFullYear()} Muhamad Hamudi. Crafted with precision in{" "}
            {profile.location}.
          </p>
        </div>

        <ul className="flex items-center gap-3" aria-label="Social links">
          {profile.socials.map(({ label, href }, i) => {
            const Icon = socialIcons[i] ?? FiMail;
            return (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  onMouseDown={spawnRipple}
                  className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-card text-secondary shadow-neu transition-all hover:-translate-y-0.5 hover:text-primary hover:shadow-neu-lg hover:shadow-glow"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              </li>
            );
          })}
          <li>
            <Link
              to="/services#contact"
              aria-label="Email"
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-card text-secondary shadow-neu transition-all hover:-translate-y-0.5 hover:text-primary hover:shadow-neu-lg"
            >
              <FiMail size={18} aria-hidden="true" />
            </Link>
          </li>
        </ul>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          onMouseDown={spawnRipple}
          aria-label="Back to top"
          className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-grad-button text-white shadow-neu transition-transform hover:-translate-y-1 hover:shadow-glow active:scale-90"
        >
          <FiArrowUp size={18} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
