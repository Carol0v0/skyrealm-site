import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface GlowButtonProps {
  to: string;
  children: string;
  variant?: "primary" | "secondary";
}

const GlowButton = ({ to, children, variant = "primary" }: GlowButtonProps) => (
  <Link
    to={to}
    className={[
      "group inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition duration-200 hover:-translate-y-1",
      variant === "primary"
        ? "bg-skyrealm text-white shadow-glow hover:bg-sky-500"
        : "border border-sky-200 bg-white/75 text-sky-950 hover:border-sky-400 hover:bg-white",
    ].join(" ")}
  >
    {children}
    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
  </Link>
);

export default GlowButton;
