import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({ children, delay = 0, className, y = 36, duration = 0.7 }: { children: ReactNode; delay?: number; className?: string; y?: number; duration?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0.2, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow"><span />{children}</p>;
}

export const EMAIL = "amawi.team@zohomail.com";
export const EMAIL_CC = "ishimweamanid@gmail.com";
export const PHONE = "+250 796 919 900";
export const TEL = "tel:+250796919900";
export const WHATSAPP = "https://wa.me/250796919900";
