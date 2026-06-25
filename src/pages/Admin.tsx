import { FormEvent, useMemo, useState } from "react";
import { LogOut, ShieldCheck, Trash2, UserCheck, UserX } from "lucide-react";
import PageShell from "../components/PageShell";
import SectionHeader from "../components/SectionHeader";
import StatusBadge from "../components/StatusBadge";
import type { JoinApplication, Member, MemberSubmission, ReviewStatus } from "../types";
import {
  deleteMember,
  getApplications,
  getMemberSubmissions,
  getMembers,
  isAdminLoggedIn,
  loginAdmin,
  logoutAdmin,
  updateApplicationStatus,
  updateMemberSubmissionStatus,
} from "../utils/storage";

const Admin = () => {
  const [loggedIn, setLoggedIn] = useState(isAdminLoggedIn());
  const [error, setError] = useState("");
  const [applications, setApplications] = useState(getApplications());
  const [submissions, setSubmissions] = useState(getMemberSubmissions());
  const [members, setMembers] = useState(getMembers());

  const pendingApplications = useMemo(
    () => applications.filter((item) => item.status === "pending"),
    [applications],
  );
  const pendingSubmissions = useMemo(
    () => submissions.filter((item) => item.status === "pending"),
    [submissions],
  );
  const approvedMembers = useMemo(
    () => members.filter((item) => item.status === "approved"),
    [members],
  );

  const refresh = () => {
    setApplications(getApplications());
    setSubmissions(getMemberSubmissions());
    setMembers(getMembers());
  };

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const ok = loginAdmin(String(form.get("username") || ""), String(form.get("password") || ""));
    setLoggedIn(ok);
    setError(ok ? "" : "账号或密码不正确");
  };

  const handleLogout = () => {
    logoutAdmin();
    setLoggedIn(false);
  };

  const reviewApplication = (id: string, status: ReviewStatus) => {
    updateApplicationStatus(id, status);
    refresh();
  };

  const reviewSubmission = (id: string, status: ReviewStatus) => {
    updateMemberSubmissionStatus(id, status);
    refresh();
  };

  const removeMember = (id: string) => {
    deleteMember(id);
    refresh();
  };

  if (!loggedIn) {
    return (
      <PageShell className="grid place-items-center">
        <form onSubmit={handleLogin} className="glass w-full max-w-md rounded-2xl p-8">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-xl bg-skyrealm shadow-glow">
            <ShieldCheck className="h-7 w-7 text-white" />
          </div>
          <h1 className="mt-6 text-center text-3xl font-black text-sky-950">管理后台登录</h1>
          <p className="mt-2 text-center text-sm text-sky-700">默认账号 admin，密码 123456</p>
          {error && <p className="mt-5 rounded-xl bg-red-50 p-3 text-red-700">{error}</p>}
          <div className="mt-6 grid gap-4">
            <div>
              <label className="form-label" htmlFor="username">
                管理员账号
              </label>
              <input id="username" name="username" className="form-input" required />
            </div>
            <div>
              <label className="form-label" htmlFor="password">
                管理员密码
              </label>
              <input id="password" name="password" type="password" className="form-input" required />
            </div>
            <button className="rounded-xl bg-skyrealm px-5 py-3 font-black text-white shadow-glow transition hover:-translate-y-1 hover:bg-sky-500">
              登录后台
            </button>
          </div>
        </form>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeader
          eyebrow="Admin Console"
          title="逐空管理后台"
          subtitle="这是一个 localStorage 模拟后台，用于审核入会申请和成员档案。"
        />
        <button
          onClick={handleLogout}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-sky-200 bg-white/70 px-4 py-3 text-sm font-bold text-sky-900 transition hover:border-sky-400"
        >
          <LogOut className="h-4 w-4" />
          退出登录
        </button>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <Metric label="待审核入会申请" value={pendingApplications.length} />
        <Metric label="待审核成员档案" value={pendingSubmissions.length} />
        <Metric label="已通过成员" value={approvedMembers.length} />
      </div>

      <AdminSection title="待审核入会申请">
        {pendingApplications.length ? (
          pendingApplications.map((item) => (
            <ApplicationItem
              key={item.id}
              item={item}
              onApprove={() => reviewApplication(item.id, "approved")}
              onReject={() => reviewApplication(item.id, "rejected")}
            />
          ))
        ) : (
          <Empty text="暂无待审核入会申请。" />
        )}
      </AdminSection>

      <AdminSection title="待审核成员档案">
        {pendingSubmissions.length ? (
          pendingSubmissions.map((item) => (
            <SubmissionItem
              key={item.id}
              item={item}
              onApprove={() => reviewSubmission(item.id, "approved")}
              onReject={() => reviewSubmission(item.id, "rejected")}
            />
          ))
        ) : (
          <Empty text="暂无待审核成员档案。" />
        )}
      </AdminSection>

      <AdminSection title="已通过成员">
        {approvedMembers.length ? (
          approvedMembers.map((member) => (
            <MemberAdminItem key={member.id} member={member} onDelete={() => removeMember(member.id)} />
          ))
        ) : (
          <Empty text="暂无已通过成员。" />
        )}
      </AdminSection>
    </PageShell>
  );
};

const Metric = ({ label, value }: { label: string; value: number }) => (
  <div className="glass rounded-2xl p-5">
    <p className="text-sm text-sky-800/65">{label}</p>
    <p className="mt-2 text-4xl font-black text-sky-950">{value}</p>
  </div>
);

const AdminSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mt-10">
    <h2 className="text-2xl font-black text-sky-950">{title}</h2>
    <div className="mt-5 grid gap-4">{children}</div>
  </section>
);

const Empty = ({ text }: { text: string }) => (
  <div className="rounded-2xl border border-sky-200 bg-white/65 p-6 text-sky-700">{text}</div>
);

const ApplicationItem = ({
  item,
  onApprove,
  onReject,
}: {
  item: JoinApplication;
  onApprove: () => void;
  onReject: () => void;
}) => (
  <div className="glass rounded-2xl p-5">
    <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-xl font-black text-sky-950">{item.gameName}</h3>
          <StatusBadge status={item.status} />
        </div>
        <p className="mt-2 text-sm text-sky-800/65">
          MC ID：{item.minecraftId} · QQ：{item.qq} · 年龄：{item.age || "未填写"}
        </p>
        <p className="mt-3 text-sky-800">常玩时间：{item.playTime}</p>
        <p className="text-sky-800">擅长玩法：{item.playStyle}</p>
        <p className="mt-3 leading-7 text-sky-800">加入原因：{item.reason}</p>
        <p className="mt-2 text-sm text-sky-800/65">以前玩过：{item.previousServers}</p>
      </div>
      <ReviewActions onApprove={onApprove} onReject={onReject} />
    </div>
  </div>
);

const SubmissionItem = ({
  item,
  onApprove,
  onReject,
}: {
  item: MemberSubmission;
  onApprove: () => void;
  onReject: () => void;
}) => (
  <div className="glass rounded-2xl p-5">
    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
      <div className="flex gap-4">
        <img src={item.avatar} alt={item.nickname} className="h-16 w-16 rounded-xl bg-white/5" />
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-xl font-black text-sky-950">{item.nickname}</h3>
            <StatusBadge status={item.status} />
          </div>
          <p className="mt-2 text-sm text-sky-800/65">
            {item.role} · MC ID：{item.minecraftId} · QQ：{item.qq}
          </p>
          <p className="mt-3 leading-7 text-sky-800">{item.intro}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {item.skills.map((skill) => (
              <span key={skill} className="rounded-full bg-sky-100 px-3 py-1 text-xs text-sky-900">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
      <ReviewActions onApprove={onApprove} onReject={onReject} />
    </div>
  </div>
);

const MemberAdminItem = ({ member, onDelete }: { member: Member; onDelete: () => void }) => (
  <div className="glass flex flex-col gap-4 rounded-2xl p-5 md:flex-row md:items-center md:justify-between">
    <div className="flex items-center gap-4">
      <img src={member.avatar} alt={member.nickname} className="h-14 w-14 rounded-xl bg-white/5" />
      <div>
        <h3 className="text-lg font-black text-sky-950">{member.nickname}</h3>
        <p className="text-sm text-sky-800/65">
          {member.role} · {member.minecraftId}
        </p>
      </div>
    </div>
    <button
      onClick={onDelete}
      className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-300 bg-red-50 px-4 py-2 text-sm font-bold text-red-700 transition hover:bg-red-100"
    >
      <Trash2 className="h-4 w-4" />
      删除成员
    </button>
  </div>
);

const ReviewActions = ({ onApprove, onReject }: { onApprove: () => void; onReject: () => void }) => (
  <div className="flex shrink-0 gap-2">
    <button
      onClick={onApprove}
      className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-bold text-white transition hover:-translate-y-1"
    >
      <UserCheck className="h-4 w-4" />
      通过
    </button>
    <button
      onClick={onReject}
      className="inline-flex items-center gap-2 rounded-xl bg-danger px-4 py-2 text-sm font-bold text-white transition hover:-translate-y-1"
    >
      <UserX className="h-4 w-4" />
      拒绝
    </button>
  </div>
);

export default Admin;
