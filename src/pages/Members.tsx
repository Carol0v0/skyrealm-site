import { Link } from "react-router-dom";
import GlowButton from "../components/GlowButton";
import MemberCard from "../components/MemberCard";
import PageShell from "../components/PageShell";
import SectionHeader from "../components/SectionHeader";
import { getApprovedMembers } from "../utils/storage";

const Members = () => {
  const members = getApprovedMembers();

  return (
    <PageShell>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeader
          eyebrow="Members"
          title="逐空成员概览"
          subtitle="这里不是冷冰冰的名单，更像一本小镇成员册。称呼、梗、擅长方向和一点点黑历史，都会慢慢补上。"
        />
        <GlowButton to="/member-submit" variant="secondary">
          补充成员档案
        </GlowButton>
      </div>

      {members.length > 0 ? (
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {members.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </div>
      ) : (
        <div className="glass mt-10 rounded-2xl p-8 text-center">
          <p className="text-sky-800">暂时没有已通过成员。</p>
          <Link className="mt-4 inline-block text-sky-600" to="/member-submit">
            提交第一份成员档案
          </Link>
        </div>
      )}
    </PageShell>
  );
};

export default Members;
