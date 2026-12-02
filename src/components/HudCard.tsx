import { motion, type HTMLMotionProps } from "framer-motion";
import { useSpotlight } from "@/hooks/useSpotlight";
import { revealItem } from "@/components/motion/reveal";

// bracketed, spotlit card; staggers in when placed inside a reveal() container
export const HudCard = ({ className = "", ...props }: HTMLMotionProps<"div">) => {
  const ref = useSpotlight<HTMLDivElement>();
  return (
    <motion.div
      ref={ref}
      variants={revealItem}
      className={`hud-frame spotlight border border-border bg-card/60 ${className}`}
      {...props}
    />
  );
};
