import { AnimatePresence, motion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** Smoothly shows and hides content; the content is unmounted while hidden. */
export function Reveal({ show, children }: { show: boolean; children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.18 }}>
      <AnimatePresence initial={false}>
        {show && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
