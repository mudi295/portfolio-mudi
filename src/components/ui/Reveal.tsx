import { motion, type Variants } from "framer-motion";
import type { PropsWithChildren } from "react";

type Effect =
  | "fade"
  | "up"
  | "left"
  | "right"
  | "scale"
  | "blur"
  | "mask"
  | "clip"
  | "rotate";

const variants: Record<Effect, Variants> = {
  fade: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
  up: { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -48 }, visible: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 48 }, visible: { opacity: 1, x: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1 } },
  blur: {
    hidden: { opacity: 0, filter: "blur(10px)", y: 20 },
    visible: { opacity: 1, filter: "blur(0px)", y: 0 },
  },
  // Vertical mask wipe — content unveils from the bottom edge upward
  mask: {
    hidden: { clipPath: "inset(100% 0% 0% 0%)", opacity: 0.6 },
    visible: { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 },
  },
  // Horizontal clip-path reveal — content unveils left to right
  clip: {
    hidden: { clipPath: "inset(0% 100% 0% 0%)" },
    visible: { clipPath: "inset(0% 0% 0% 0%)" },
  },
  rotate: {
    hidden: { opacity: 0, rotate: -6, y: 30, transformOrigin: "top left" },
    visible: { opacity: 1, rotate: 0, y: 0 },
  },
};

interface RevealProps extends PropsWithChildren {
  effect?: Effect;
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
}

/** Scroll-triggered reveal wrapper used across every section. */
export default function Reveal({
  children,
  effect = "up",
  delay = 0,
  duration = 0.7,
  className,
  once = true,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-80px" }}
      variants={variants[effect]}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
