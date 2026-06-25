import type { ReviewStatus } from "../types";

const styles: Record<ReviewStatus, string> = {
  pending: "border-yellow-300/30 bg-yellow-300/10 text-yellow-200",
  approved: "border-emerald-300/30 bg-emerald-300/10 text-emerald-200",
  rejected: "border-red-300/30 bg-red-300/10 text-red-200",
};

const labels: Record<ReviewStatus, string> = {
  pending: "待审核",
  approved: "已通过",
  rejected: "已拒绝",
};

const StatusBadge = ({ status }: { status: ReviewStatus }) => (
  <span className={`rounded-full border px-3 py-1 text-xs font-bold ${styles[status]}`}>
    {labels[status]}
  </span>
);

export default StatusBadge;
