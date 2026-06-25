export type ReviewStatus = "pending" | "approved" | "rejected";

export type SkillTag =
  | "建筑"
  | "生存"
  | "红石"
  | "指令"
  | "管理"
  | "整合包"
  | "PVP"
  | "探索"
  | "美术"
  | "后勤";

export interface Member {
  id: string;
  nickname: string;
  role: string;
  minecraftId: string;
  qq: string;
  avatar: string;
  skills: SkillTag[];
  intro: string;
  bio: string;
  joinDate: string;
  mainServer: string;
  works: string[];
  favoriteGames: string[];
  signature: string;
  status: ReviewStatus;
  createdAt: string;
}

export interface MemberSubmission {
  id: string;
  nickname: string;
  minecraftId: string;
  qq: string;
  role: string;
  avatar: string;
  skills: SkillTag[];
  intro: string;
  signature: string;
  status: ReviewStatus;
  createdAt: string;
}

export interface JoinApplication {
  id: string;
  gameName: string;
  minecraftId: string;
  qq: string;
  age?: string;
  playTime: string;
  playStyle: string;
  canFollowRules: boolean;
  reason: string;
  willingForGames: boolean;
  previousServers: string;
  status: ReviewStatus;
  createdAt: string;
}

export interface GameCard {
  name: string;
  description: string;
  players: string;
  mood: string;
}
