import { motion } from "framer-motion";
import { ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  delay?: number;
}

export const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const } },
};

export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

const AnimatedSection = ({ children, className = "", id, delay = 0 }: AnimatedSectionProps) => (
  <motion.section
    id={id}
    className={className}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.15 }}
    variants={{
      hidden: {},
      visible: { transition: { staggerChildren: 0.15, delayChildren: delay } },
    }}
  >
    {children}
  </motion.section>
);

export const AnimatedElement = ({
  children,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "p" | "h1" | "h2" | "h3" | "span";
}) => {
  const Component = motion[as];
  return (
    <Component className={className} variants={fadeInUp}>
      {children}
    </Component>
  );
};

export default AnimatedSection;
