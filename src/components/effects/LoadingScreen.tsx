import { motion } from "framer-motion";

export default function LoadingScreen() {
  return (
    <motion.div
      key="loader"
      exit={{ opacity: 0, filter: "blur(8px)" }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-base"
      role="status"
      aria-label="Loading portfolio"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex h-20 w-20 items-center justify-center rounded-3xl bg-card shadow-neu"
      >
        <span className="text-gradient text-3xl font-extrabold">MH</span>
      </motion.div>
      <div className="h-1.5 w-40 overflow-hidden rounded-full bg-base-alt shadow-neu-inset">
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ repeat: Infinity, duration: 1.1, ease: "easeInOut" }}
          className="h-full w-1/2 rounded-full bg-grad-secondary"
        />
      </div>
    </motion.div>
  );
}
