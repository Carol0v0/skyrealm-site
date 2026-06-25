import { Hammer, Info, Network, Package, Server, ShieldCheck, Wrench } from "lucide-react";
import PageShell from "../components/PageShell";
import SectionHeader from "../components/SectionHeader";

const modes = [
  {
    icon: Hammer,
    title: "创造 / 建筑测试",
    text: "想搭东西、试结构、看配色的时候会用。一般不会写成什么正式项目，能用就行。",
  },
  {
    icon: ShieldCheck,
    title: "生存 / 临时联机",
    text: "有人想开个小局，或者几个人短期一起玩，会看情况切过去。",
  },
  {
    icon: Package,
    title: "模组 / 整合包",
    text: "不是所有包都随时能上，主要看机器和配置能不能顶住。想玩可以先在群里问。",
  },
];

const notes = [
  "只有一个统一入口，不是每个人都能自己随便新建服务器。",
  "切换玩法前一般会先在群里说一声，避免把别人正在玩的档顶掉。",
  "版本、白名单、存档这些由管理员处理，不用把它理解成商业面板。",
  "它更像群里备用的公共工具，什么时候用、用来干什么，看当时大家的需求。",
];

const Panel = () => (
  <PageShell>
    <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
      <div>
        <SectionHeader
          eyebrow="Server"
          title="群里那台面板服"
          subtitle="简单说，就是逐空内部有一个统一 IP 的服务器入口。需要的时候可以切成创造、生存或者模组服，不是每个成员各开各的。"
        />
        <div className="mt-8 rounded-2xl border border-sky-200 bg-white/70 p-5 text-sky-900 shadow-sm">
          <p className="font-black text-sky-950">想用的话怎么说？</p>
          <p className="mt-3 leading-7">
            直接在群里问就行：想开创造测试、想换模组包、想临时联机，都先说清楚。有人能处理的时候就会看情况安排。
          </p>
        </div>
      </div>

      <div className="glass rounded-3xl p-6 md:p-8">
        <div className="flex items-center justify-between gap-4 border-b border-sky-200 pb-5">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-600">Current Idea</p>
            <h2 className="mt-2 text-3xl font-black text-sky-950">一个入口，按需切换</h2>
          </div>
          <Server className="h-10 w-10 text-sky-600" />
        </div>

        <div className="mt-6 grid gap-3">
          <div className="flex items-center gap-3 rounded-xl bg-sky-50 px-4 py-3">
            <Network className="h-5 w-5 text-sky-600" />
            <span className="font-semibold text-sky-950">统一 IP 进入</span>
          </div>
          <div className="flex items-center gap-3 rounded-xl bg-sky-50 px-4 py-3">
            <Wrench className="h-5 w-5 text-sky-600" />
            <span className="font-semibold text-sky-950">玩法切换由管理员处理</span>
          </div>
          <div className="flex items-center gap-3 rounded-xl bg-orange-50 px-4 py-3">
            <Info className="h-5 w-5 text-orange-600" />
            <span className="font-semibold text-orange-900">切服前先看群里有没有人在用</span>
          </div>
        </div>
      </div>
    </div>

    <div className="mt-14 grid gap-5 md:grid-cols-3">
      {modes.map((mode) => (
        <div key={mode.title} className="glass rounded-2xl p-6">
          <mode.icon className="h-7 w-7 text-sky-600" />
          <h2 className="mt-5 text-xl font-black text-sky-950">{mode.title}</h2>
          <p className="mt-3 leading-7 text-sky-900/78">{mode.text}</p>
        </div>
      ))}
    </div>

    <div className="mt-10 glass rounded-2xl p-6">
      <h2 className="text-2xl font-black text-sky-950">先说清楚的几件事</h2>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {notes.map((note) => (
          <p key={note} className="rounded-xl border border-sky-200 bg-white/70 px-4 py-3 leading-7 text-sky-900">
            {note}
          </p>
        ))}
      </div>
    </div>
  </PageShell>
);

export default Panel;
