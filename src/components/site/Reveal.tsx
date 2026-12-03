import { motion } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Direction the panel slides in from. */
  from?: "up" | "left" | "right";
};

const OFFSET = {
  up: { x: 0, y: 36 },
  left: { x: -60, y: 0 },
  right: { x: 60, y: 0 },
} as const;

/** Comic panel that slides into view as the visitor scrolls. */
export function Reveal({ children, className, delay = 0, from = "up" }: Props) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, rotate: from === "up" ? -1.5 : 0, ...OFFSET[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}
