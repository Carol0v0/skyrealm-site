import { FormEvent, useState } from "react";
import PageShell from "../components/PageShell";
import SectionHeader from "../components/SectionHeader";
import { skillOptions } from "../data/mockData";
import type { SkillTag } from "../types";
import { addMemberSubmission } from "../utils/storage";

const MemberSubmit = () => {
  const [success, setSuccess] = useState(false);
  const [skills, setSkills] = useState<SkillTag[]>(["建筑"]);

  const toggleSkill = (skill: SkillTag) => {
    setSkills((current) =>
      current.includes(skill) ? current.filter((item) => item !== skill) : [...current, skill],
    );
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    addMemberSubmission({
      nickname: String(form.get("nickname") || ""),
      minecraftId: String(form.get("minecraftId") || ""),
      qq: String(form.get("qq") || ""),
      role: String(form.get("role") || ""),
      avatar:
        String(form.get("avatar") || "") ||
        `https://api.dicebear.com/9.x/pixel-art/svg?seed=${encodeURIComponent(
          String(form.get("nickname") || "member"),
        )}`,
      skills,
      intro: String(form.get("intro") || ""),
      signature: String(form.get("signature") || ""),
    });
    event.currentTarget.reset();
    setSkills(["建筑"]);
    setSuccess(true);
  };

  return (
    <PageShell>
      <SectionHeader
        eyebrow="Profile"
        title="提交成员档案"
        subtitle="想补充成员册可以先提交，管理员通过后才会显示。写得真实一点就行，不用太正式。"
      />

      <form onSubmit={handleSubmit} className="glass mt-10 grid gap-5 rounded-2xl p-6 md:p-8">
        {success && (
          <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-emerald-800">
            成员档案已提交，等待管理员审核。
          </div>
        )}
        <div className="grid gap-5 md:grid-cols-2">
          <Field name="nickname" label="昵称" required />
          <Field name="minecraftId" label="Minecraft ID" required />
          <Field name="qq" label="QQ 昵称或 QQ 号" required />
          <Field name="role" label="身份 / 职位" placeholder="例如：建筑师 / 生存玩家" required />
          <Field name="avatar" label="头像链接" placeholder="可留空，会自动生成像素头像" />
          <Field name="signature" label="个性签名" required />
        </div>

        <div>
          <label className="form-label">擅长方向</label>
          <div className="flex flex-wrap gap-2">
            {skillOptions.map((skill) => (
              <button
                type="button"
                key={skill}
                onClick={() => toggleSkill(skill)}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  skills.includes(skill)
                    ? "border-sky-400 bg-skyrealm text-white"
                    : "border-sky-200 bg-white/70 text-sky-900 hover:border-sky-400"
                }`}
              >
                {skill}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="form-label" htmlFor="intro">
            简介
          </label>
          <textarea
            id="intro"
            name="intro"
            className="form-input min-h-32"
            placeholder="简单介绍你的玩法方向、作品或想让大家认识你的地方"
            required
          />
        </div>

        <button className="rounded-xl bg-skyrealm px-5 py-3 font-black text-white shadow-glow transition hover:-translate-y-1 hover:bg-sky-500">
          提交待审核
        </button>
      </form>
    </PageShell>
  );
};

const Field = ({
  name,
  label,
  placeholder,
  required,
}: {
  name: string;
  label: string;
  placeholder?: string;
  required?: boolean;
}) => (
  <div>
    <label className="form-label" htmlFor={name}>
      {label}
    </label>
    <input id={name} name={name} className="form-input" placeholder={placeholder} required={required} />
  </div>
);

export default MemberSubmit;
