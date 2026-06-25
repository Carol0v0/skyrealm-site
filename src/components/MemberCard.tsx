import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import type { Member } from "../types";

interface MemberCardProps {
  member: Member;
}

const MemberCard = ({ member }: MemberCardProps) => (
  <motion.div whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 260, damping: 18 }}>
    <Link
      to={`/members/${member.id}`}
      className="glass group block h-full rounded-2xl p-5 transition hover:-translate-y-1 hover:border-sky-300"
    >
      <div className="flex items-start gap-4">
        <img
          src={member.avatar}
          alt={member.nickname}
          className="h-16 w-16 rounded-xl border border-white/10 bg-white/5 object-cover"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
          <h3 className="truncate text-xl font-black text-sky-950">{member.nickname}</h3>
            <ExternalLink className="h-4 w-4 shrink-0 text-sky-400 transition group-hover:text-skyrealm" />
          </div>
          <p className="mt-1 text-sm font-bold text-sky-700">{member.role}</p>
          <p className="mt-2 text-sm text-sky-800/70">MC ID：{member.minecraftId}</p>
          <p className="text-sm text-sky-800/70">称呼：{member.qq}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {member.skills.map((skill) => (
          <span key={skill} className="rounded-full bg-sky-100 px-3 py-1 text-xs text-sky-900">
            {skill}
          </span>
        ))}
      </div>
      <p className="mt-4 leading-7 text-slate-800">{member.intro}</p>
    </Link>
  </motion.div>
);

export default MemberCard;
