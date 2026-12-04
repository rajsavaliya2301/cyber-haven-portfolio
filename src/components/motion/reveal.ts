import type { Variants } from "framer-motion";
import { prefersReducedMotion } from "@/lib/motion";

const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };

export const revealItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.2, 0.7, 0.2, 1] } },
};

// Props for a motion container whose revealItem children stagger in once; reduced motion renders the final state.
export const reveal = () =>
  ({
    initial: prefersReducedMotion() ? false : "hidden",
    whileInView: "show",
    viewport: { once: true, margin: "-80px" },
    variants: group,
  }) as const;
