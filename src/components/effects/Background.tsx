import { Suspense, lazy } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const ThreeParticles = lazy(() => import("./ThreeParticles"));

/** Layered ambient background: gradient blobs, grid, noise, particles.
 *  Fixed behind all content; drifts subtly with scroll. */
export default function Background() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 160]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-grad-hero" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_85%,rgba(59,117,151,0.18),transparent_55%)]" />
      {/* Continuously panning gradient mesh — keeps the surface alive even without scroll */}
      <div className="mesh-bg absolute inset-0" />

      <motion.div
        style={{ y: y1 }}
        className="absolute -top-32 -right-32 h-[520px] w-[520px] rounded-full bg-accent/25 blur-3xl animate-blob"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute top-1/2 -left-40 h-[460px] w-[460px] rounded-full bg-secondary/20 blur-3xl animate-blob [animation-delay:-6s]"
      />
      <motion.div
        style={{ y: y1 }}
        className="absolute -bottom-40 right-1/4 h-[420px] w-[420px] rounded-full bg-primary/10 blur-3xl animate-blob [animation-delay:-12s]"
      />

      <div className="absolute inset-0 bg-grid" />
      <div className="absolute inset-0 bg-noise" />
      <Suspense fallback={null}>
        <ThreeParticles />
      </Suspense>
    </div>
  );
}
