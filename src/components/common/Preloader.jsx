
import { motion } from "framer-motion";

export default function Preloader() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
    >
      <div className="flex flex-col items-center gap-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex h-16 w-16 items-center justify-center rounded-2xl border border-gold/30 bg-surface shadow-gold"
        >
          <span className="font-display text-3xl font-semibold text-gold">
            V.
          </span>
        </motion.div>

        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-muted">
            VEYORA STUDIO
          </span>

          <div className="h-1 w-32 overflow-hidden rounded-full bg-surface-tertiary">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="h-full w-full rounded-full bg-gold"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
