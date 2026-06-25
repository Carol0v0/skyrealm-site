import { FormEvent, useState } from "react";
import { Mic, Send, Sparkles } from "lucide-react";
import PageShell from "../components/PageShell";
import SectionHeader from "../components/SectionHeader";
import { joinRequirements, organizationRules, townInfo } from "../data/mockData";
import { addApplication } from "../utils/storage";

const Apply = () => {
  const [success, setSuccess] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    addApplication({
      gameName: String(form.get("gameName") || ""),
      minecraftId: String(form.get("minecraftId") || ""),
      qq: String(form.get("qq") || ""),
      age: String(form.get("age") || ""),
      playTime: String(form.get("playTime") || ""),
      playStyle: String(form.get("playStyle") || ""),
      canFollowRules: form.get("canFollowRules") === "on",
      reason: String(form.get("reason") || ""),
      willingForGames: form.get("willingForGames") === "on",
      previousServers: String(form.get("previousServers") || ""),
    });
    event.currentTarget.reset();
    setSuccess(true);
  };

  return (
    <PageShell>
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <SectionHeader
            eyebrow="Join"
            title="想来逐空玩？"
            subtitle="先看看条件，差不多满足就可以填一下申请。通过后管理员会通过 QQ 联系你。"
          />
          <div className="glass mt-8 rounded-2xl p-6">
            <h2 className="flex items-center gap-2 text-2xl font-black text-sky-950">
              <Sparkles className="h-6 w-6 text-ember" />
              加入条件
            </h2>
            <div className="mt-5 grid gap-3">
              {joinRequirements.map((item) => (
                <p key={item} className="rounded-xl bg-sky-50/80 px-4 py-3 text-sky-900">
                  {item}
                </p>
              ))}
            </div>
            <div className="mt-5 rounded-2xl border border-orange-200 bg-orange-50/80 p-4 text-orange-900">
              审核群：<span className="font-black">{townInfo.group}</span>
            </div>
          </div>

          <div className="glass mt-5 rounded-2xl p-6">
            <h2 className="text-xl font-black text-sky-950">规矩不多，但要记一下</h2>
            <div className="mt-4 grid gap-2">
              {organizationRules.map((rule) => (
                <p key={rule} className="text-sm leading-7 text-sky-800">
                  · {rule}
                </p>
              ))}
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="glass grid gap-5 rounded-2xl p-6 md:p-8">
          {success && (
            <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 font-bold text-emerald-800">
              你的申请已提交，请等待管理员通过 QQ 联系你。
            </div>
          )}
          <div className="grid gap-5 md:grid-cols-2">
            <Field name="gameName" label="游戏昵称" required />
            <Field name="minecraftId" label="Minecraft ID" required />
            <Field name="qq" label="QQ 号" required />
            <Field name="age" label="年龄，可选" />
            <Field name="playTime" label="常玩时间" placeholder="例如：晚上 / 周末 / 放假比较多" required />
            <Field name="playStyle" label="擅长玩法" placeholder="建筑、生电、开荒、探索等" required />
          </div>
          <TextArea name="reason" label="为什么想加入逐空之域" required />
          <TextArea name="previousServers" label="以前玩过哪些服务器" required />

          <label className="flex items-center gap-3 rounded-xl border border-sky-200 bg-white/70 p-4 text-sky-900">
            <input name="canFollowRules" type="checkbox" className="h-5 w-5 accent-sky-500" required />
            我能遵守小镇规则
          </label>
          <label className="flex items-center gap-3 rounded-xl border border-sky-200 bg-white/70 p-4 text-sky-900">
            <input name="willingForGames" type="checkbox" className="h-5 w-5 accent-sky-500" />
            可以的话，我也愿意参与团建
          </label>

          <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-skyrealm px-5 py-3 font-black text-white shadow-glow transition hover:-translate-y-1 hover:bg-sky-500">
            <Send className="h-4 w-4" />
            提交申请
          </button>
          <p className="flex items-center gap-2 text-sm text-sky-700">
            <Mic className="h-4 w-4" />
            尽量能开麦会更好，不强迫社牛。
          </p>
        </form>
      </div>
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

const TextArea = ({ name, label, required }: { name: string; label: string; required?: boolean }) => (
  <div>
    <label className="form-label" htmlFor={name}>
      {label}
    </label>
    <textarea id={name} name={name} className="form-input min-h-28" required={required} />
  </div>
);

export default Apply;
