import { motion } from "framer-motion";
import { Users } from "lucide-react";
import PageShell from "../components/PageShell";
import SectionHeader from "../components/SectionHeader";
import { gameCards } from "../data/mockData";

const Games = () => (
  <PageShell>
    <SectionHeader
      eyebrow="Games"
      title="不止于 Minecraft"
      subtitle="团建不固定，也不强制。除了 MC，群里有人喜欢三角洲、第五人格或者别的 Steam 多人游戏；能找到同好，就可以一起玩。"
      align="center"
    />

    <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {gameCards.map((game) => (
        <motion.div
          key={game.name}
          whileHover={{ y: -8, scale: 1.01 }}
          className="glass rounded-2xl p-6"
        >
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-black text-sky-950">{game.name}</h2>
            <Users className="h-5 w-5 text-sky-600" />
          </div>
          <p className="mt-4 leading-7 text-sky-900/78">{game.description}</p>
          <div className="mt-5 grid gap-3 text-sm">
            <p className="rounded-xl bg-sky-50/85 px-4 py-3 text-sky-900">适合人数：{game.players}</p>
            <p className="rounded-xl bg-orange-50/90 px-4 py-3 text-orange-900">
              约局感觉：{game.mood}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  </PageShell>
);

export default Games;
