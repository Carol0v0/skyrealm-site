import { defaultMembers } from "../data/mockData";
import type { JoinApplication, Member, MemberSubmission, ReviewStatus } from "../types";

const STORAGE_KEYS = {
  members: "skyrealm.members",
  memberSubmissions: "skyrealm.memberSubmissions",
  applications: "skyrealm.applications",
  adminLoggedIn: "skyrealm.adminLoggedIn",
  seedVersion: "skyrealm.seedVersion",
};

const CURRENT_SEED_VERSION = "sky-town-v5";
const legacySeedIds = new Set(["member-aurora", "member-redstone", "member-pack"]);
const currentSeedIds = new Set(defaultMembers.map((member) => member.id));

const read = <T>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

const write = <T>(key: string, value: T) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const createId = (prefix: string) =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export const initStorage = () => {
  const seedVersion = localStorage.getItem(STORAGE_KEYS.seedVersion);
  if (!localStorage.getItem(STORAGE_KEYS.members) || seedVersion !== CURRENT_SEED_VERSION) {
    const existingMembers = getMembers();
    const customMembers = existingMembers.filter(
      (member) => !legacySeedIds.has(member.id) && !currentSeedIds.has(member.id),
    );
    write(STORAGE_KEYS.members, [...defaultMembers, ...customMembers]);
    localStorage.setItem(STORAGE_KEYS.seedVersion, CURRENT_SEED_VERSION);
  }
  if (!localStorage.getItem(STORAGE_KEYS.memberSubmissions)) {
    write(STORAGE_KEYS.memberSubmissions, []);
  }
  if (!localStorage.getItem(STORAGE_KEYS.applications)) {
    write(STORAGE_KEYS.applications, []);
  }
};

export const getMembers = () => read<Member[]>(STORAGE_KEYS.members, defaultMembers);

export const getApprovedMembers = () =>
  getMembers().filter((member) => member.status === "approved");

export const getMemberById = (id: string) =>
  getMembers().find((member) => member.id === id && member.status === "approved");

export const saveMembers = (members: Member[]) => write(STORAGE_KEYS.members, members);

export const deleteMember = (id: string) => {
  saveMembers(getMembers().filter((member) => member.id !== id));
};

export const addMemberSubmission = (
  data: Omit<MemberSubmission, "id" | "status" | "createdAt">,
) => {
  const submissions = getMemberSubmissions();
  const submission: MemberSubmission = {
    ...data,
    id: createId("profile"),
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  write(STORAGE_KEYS.memberSubmissions, [submission, ...submissions]);
  return submission;
};

export const getMemberSubmissions = () =>
  read<MemberSubmission[]>(STORAGE_KEYS.memberSubmissions, []);

export const updateMemberSubmissionStatus = (id: string, status: ReviewStatus) => {
  const submissions = getMemberSubmissions().map((item) =>
    item.id === id ? { ...item, status } : item,
  );
  write(STORAGE_KEYS.memberSubmissions, submissions);

  if (status === "approved") {
    const submission = submissions.find((item) => item.id === id);
    if (submission && !getMembers().some((member) => member.id === id)) {
      const approvedMember: Member = {
        id: submission.id,
        nickname: submission.nickname,
        role: submission.role,
        minecraftId: submission.minecraftId,
        qq: submission.qq,
        avatar: submission.avatar,
        skills: submission.skills,
        intro: submission.intro,
        bio: submission.intro,
        joinDate: new Date().toISOString().slice(0, 10),
        mainServer: "逐空之域成员服",
        works: ["待补充"],
        favoriteGames: ["Minecraft"],
        signature: submission.signature,
        status: "approved",
        createdAt: submission.createdAt,
      };
      saveMembers([approvedMember, ...getMembers()]);
    }
  }
};

export const addApplication = (
  data: Omit<JoinApplication, "id" | "status" | "createdAt">,
) => {
  const applications = getApplications();
  const application: JoinApplication = {
    ...data,
    id: createId("apply"),
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  write(STORAGE_KEYS.applications, [application, ...applications]);
  return application;
};

export const getApplications = () =>
  read<JoinApplication[]>(STORAGE_KEYS.applications, []);

export const updateApplicationStatus = (id: string, status: ReviewStatus) => {
  const applications = getApplications().map((item) =>
    item.id === id ? { ...item, status } : item,
  );
  write(STORAGE_KEYS.applications, applications);
};

export const loginAdmin = (username: string, password: string) => {
  const valid = username === "admin" && password === "123456";
  if (valid) {
    localStorage.setItem(STORAGE_KEYS.adminLoggedIn, "true");
  }
  return valid;
};

export const logoutAdmin = () => localStorage.removeItem(STORAGE_KEYS.adminLoggedIn);

export const isAdminLoggedIn = () =>
  localStorage.getItem(STORAGE_KEYS.adminLoggedIn) === "true";
