import { motion } from "framer-motion";
import { MOTION } from "../../utils/motion";

export function Reveal({
  children,
  delay = 0,
  y = MOTION.revealDistance,
  duration = MOTION.revealDuration,
  className,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration, delay, ease: MOTION.ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: MOTION.staggerGap,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: MOTION.staggerItemDistance },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION.staggerItemDuration,
      ease: MOTION.ease,
    },
  },
};

export function StaggerGroup({ children, className }) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }) {
  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}
