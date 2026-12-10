import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({ children, delay = 0, className, y = 24 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children, light }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-2 text-xs font-semibold tracking-[0.2em] ${light ? "text-sun" : "text-primary"}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-sun" />
      {children}
    </p>
  );
}

export const EMAIL = "amawi.team@zohomail.com";
export const PHONE = "+250 796 919 900";
export const TEL = "tel:+250796919900";
export const WHATSAPP = "https://wa.me/250796919900";
