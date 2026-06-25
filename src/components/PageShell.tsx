import { motion } from "framer-motion";
import { ReactNode } from "react";

interface PageShellProps {
  children: ReactNode;
  className?: string;
}

const PageShell = ({ children, className = "" }: PageShellProps) => (
  <motion.section
    initial={{ opacity: 0, y: 18 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -12 }}
    transition={{ duration: 0.35 }}
    className={`mx-auto min-h-screen max-w-7xl px-4 pb-20 pt-28 md:px-6 ${className}`}
  >
    {children}
  </motion.section>
);

export default PageShell;
