import { motion } from "framer-motion";

export default function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className={`bg-card backdrop-blur-xl border border-white/10 rounded-3xl shadow-soft hover:shadow-glow transition-all p-6 ${className}`}
    >
      {children}
    </motion.div>
  );
}
