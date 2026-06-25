import { motion } from "framer-motion";
import { CalendarDays, Gamepad2, HeartHandshake, MessageCircle, Pickaxe, Users } from "lucide-react";
import heroImage from "../assets/hero-sky-island.png";
import GlowButton from "../components/GlowButton";
import { keywords, townInfo } from "../data/mockData";

const stats = [
  { icon: CalendarDays, label: "成立时间", value: "2025.03.29" },
  { icon: HeartHandshake, label: "起点", value: "ICT 10 周目" },
  { icon: Users, label: "成员氛围", value: "养老休闲" },
  { icon: MessageCircle, label: "审核群", value: townInfo.group },
];

const Home = () => (
  <motion.section
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="relative min-h-screen overflow-hidden"
  >
    <div className="absolute inset-0 hero-mask">
      <img src={heroImage} alt="" className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-sky-100/20 to-sky-50" />
      <div className="absolute inset-x-0 bottom-0 h-64 cloud-bank opacity-95" />
    </div>

    <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 pb-20 pt-32 md:px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-5xl"
      >
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/78 px-4 py-2 text-sm font-bold text-sky-900 shadow-glow backdrop-blur">
          <Pickaxe className="h-4 w-4 text-ember" />
          逐空之域——和谐有爱的小镇
        </p>
        <h1 className="title-stroke max-w-5xl text-[4.1rem] font-black leading-[0.9] tracking-normal text-sky-950 sm:text-[6rem] md:text-[8.2rem] lg:text-[9.6rem]">
          逐空之域
        </h1>
        <p className="mt-7 max-w-2xl text-lg font-semibold leading-8 text-sky-950 md:text-2xl">
          和谐有爱的小镇，大家在这里慢慢建设、慢慢熟起来。
        </p>
        <p className="mt-3 max-w-2xl leading-8 text-sky-900/78">
          起始于 ICT 10 周目的一群人，后来一起生电、建筑、探索、开荒。没有太多花里胡哨的规矩，能开心玩就很好。
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <GlowButton to="/apply">申请加入</GlowButton>
          <GlowButton to="/members" variant="secondary">
            看看镇民
          </GlowButton>
        </div>
      </motion.div>

      <div className="mt-14 grid gap-4 md:grid-cols-4">
        {stats.map((item) => (
          <motion.div key={item.label} whileHover={{ y: -6 }} className="glass rounded-2xl p-4">
            <item.icon className="h-6 w-6 text-sky-600" />
            <p className="mt-4 text-sm text-sky-800/65">{item.label}</p>
            <p className="mt-1 text-xl font-black text-sky-950">{item.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        {keywords.map((keyword) => (
          <span
            key={keyword}
            className="rounded-full border border-white/80 bg-white/65 px-4 py-2 text-sm font-semibold text-sky-900 shadow-sm backdrop-blur"
          >
            {keyword}
          </span>
        ))}
      </div>
    </div>

    <Gamepad2 className="absolute right-8 top-28 h-16 w-16 animate-float text-white/65 md:right-20 md:h-24 md:w-24" />
  </motion.section>
);

export default Home;
