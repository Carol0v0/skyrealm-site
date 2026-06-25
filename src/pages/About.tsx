import { motion } from "framer-motion";
import { Hammer, HandHeart, Map, MessageCircleHeart, Sprout } from "lucide-react";
import PageShell from "../components/PageShell";
import SectionHeader from "../components/SectionHeader";
import { organizationRules, townInfo } from "../data/mockData";

const seasonShowcase = [
  {
    title: "10 周目",
    subtitle: "X 周目建筑一览",
    items: ["欧式建筑群", "逐空之域主岛地狱门", "风神像", "樱花长廊", "倒悬天", "海上圆形工业区"],
  },
  {
    title: "11 周目",
    subtitle: "XI 周目建筑一览",
    items: ["一区商店", "nn 的盔甲架试验场", "镇内成员活动区"],
  },
  {
    title: "永久周目",
    subtitle: "建设中",
    items: ["永久周目建设中", "新的公共区域规划中", "更多建筑慢慢补上"],
  },
];

const values = [
  { icon: Sprout, title: "养老休闲", text: "不卷上线，不硬催进度，想玩的时候来就行。" },
  { icon: Hammer, title: "想做就做", text: "生电、建筑、探索、开荒，都可以放心大胆去做。" },
  { icon: MessageCircleHeart, title: "ICT 10 周目", text: "只是大家认识的起点，不拿它当门槛或者标签。" },
  { icon: HandHeart, title: "群内互助", text: "遇到问题可以在群里问一声，刚好有人有空的话，通常会一起想办法。" },
];

const About = () => (
  <PageShell>
    <SectionHeader
      eyebrow="About"
      title="关于这个小镇"
      subtitle={townInfo.about}
    />

    <div className="mt-12 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="glass rounded-2xl p-6 md:p-8">
        <p className="text-2xl font-black text-sky-950 md:text-3xl">{townInfo.slogan}</p>
        <div className="mt-6 space-y-5 leading-8 text-sky-900/78">
          <p>{townInfo.origin}</p>
          <p>{townInfo.promise}</p>
          <p>
            活跃交流主要在 QQ。审核群：<span className="font-black text-sky-700">{townInfo.group}</span>
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {values.map((item) => (
          <motion.div key={item.title} whileHover={{ y: -6 }} className="glass rounded-2xl p-5">
            <item.icon className="h-7 w-7 text-sky-600" />
            <h3 className="mt-5 text-xl font-black text-sky-950">{item.title}</h3>
            <p className="mt-3 leading-7 text-sky-800">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </div>

    <div className="mt-16">
      <SectionHeader
        eyebrow="Builds"
        title="周目建筑展示"
        subtitle="先放 10 周目、11 周目和永久周目的建筑记录，后面有图可以继续往这里补。"
      />
      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {seasonShowcase.map((season) => (
          <div key={season.title} className="glass rounded-2xl p-6">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-sky-600">
              {season.subtitle}
            </p>
            <h3 className="mt-3 text-3xl font-black text-sky-950">{season.title}</h3>
            <div className="mt-5 grid gap-3">
              {season.items.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-sky-200 bg-white/70 px-4 py-3"
                >
                  <Map className="h-5 w-5 shrink-0 text-sky-600" />
                  <p className="font-semibold text-sky-900">{item}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="mt-16">
      <SectionHeader eyebrow="Rules" title="简单说下规矩" />
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {organizationRules.map((rule) => (
          <div key={rule} className="rounded-2xl border border-sky-200 bg-white/65 p-5">
            <p className="leading-7 text-sky-900">{rule}</p>
          </div>
        ))}
      </div>
    </div>
  </PageShell>
);

export default About;
