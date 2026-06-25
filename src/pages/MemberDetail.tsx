import { Calendar, Gamepad2, MapPin, Pickaxe } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import PageShell from "../components/PageShell";
import { getMemberById } from "../utils/storage";

const MemberDetail = () => {
  const { id } = useParams();
  const member = id ? getMemberById(id) : undefined;

  if (!member) {
    return (
      <PageShell>
        <div className="glass rounded-2xl p-8 text-center">
          <h1 className="text-3xl font-black text-sky-950">没有找到该成员</h1>
          <Link to="/members" className="mt-5 inline-block text-sky-600">
            返回成员册
          </Link>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <div className="glass overflow-hidden rounded-3xl">
        <div className="relative h-44 bg-gradient-to-r from-skyrealm via-cloud to-orange-200">
          <div className="absolute inset-0 pixel-grid opacity-40" />
          <div className="absolute inset-x-0 bottom-0 h-24 cloud-bank opacity-70" />
        </div>
        <div className="-mt-16 px-5 pb-8 md:px-8">
          <img
            src={member.avatar}
            alt={member.nickname}
            className="h-32 w-32 rounded-2xl border-4 border-white bg-white object-cover shadow-glow"
          />
          <div className="mt-6 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">
                Town Member
              </p>
              <h1 className="mt-3 text-4xl font-black text-sky-950 md:text-6xl">
                {member.nickname}
              </h1>
              <p className="mt-3 text-xl font-bold text-sky-700">{member.role}</p>
              <p className="mt-6 leading-8 text-sky-900/78">{member.bio}</p>
              <p className="mt-6 rounded-2xl border border-orange-200 bg-orange-50/85 p-5 text-lg font-bold text-orange-900">
                “{member.signature}”
              </p>
            </div>

            <div className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Info icon={Pickaxe} label="Minecraft ID" value={member.minecraftId} />
                <Info icon={Calendar} label="加入时间" value={member.joinDate} />
                <Info icon={MapPin} label="常驻服务器" value={member.mainServer} />
                <Info icon={Gamepad2} label="称呼" value={member.qq} />
              </div>
              <Panel title="擅长领域" items={member.skills} />
              <Panel title="代表作品" items={member.works} />
              <Panel title="喜欢的游戏" items={member.favoriteGames} />
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
};

const Info = ({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Pickaxe;
  label: string;
  value: string;
}) => (
  <div className="rounded-2xl border border-sky-200 bg-white/65 p-5">
    <Icon className="h-5 w-5 text-sky-600" />
    <p className="mt-4 text-sm text-sky-800/62">{label}</p>
    <p className="mt-1 font-bold text-sky-950">{value}</p>
  </div>
);

const Panel = ({ title, items }: { title: string; items: string[] }) => (
  <div className="rounded-2xl border border-sky-200 bg-white/65 p-5">
    <h2 className="text-lg font-black text-sky-950">{title}</h2>
    <div className="mt-4 flex flex-wrap gap-2">
      {items.map((item) => (
        <span key={item} className="rounded-full bg-sky-100 px-3 py-1 text-sm text-sky-900">
          {item}
        </span>
      ))}
    </div>
  </div>
);

export default MemberDetail;
