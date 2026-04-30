import { formatClock } from "@/utils/time";

type HeaderProps = {
  now: Date;
  activeCount: number;
  totalCount: number;
  onCheckOutAll: () => void;
  hasActiveMembers: boolean;
};

export function Header({
  now,
  activeCount,
  totalCount,
  onCheckOutAll,
  hasActiveMembers,
}: HeaderProps) {
  return (
    <header className="app-header">
      <div>
        <p className="app-header__label">現在時刻 {formatClock(now)}</p>
        <h1>研究室 出欠管理</h1>
      </div>
      <div className="app-header__summary" aria-label="在室人数">
        <span>
          {activeCount} / {totalCount}
        </span>
        <small>在室中</small>
        <button type="button" onClick={onCheckOutAll} disabled={!hasActiveMembers}>
          全員退室
        </button>
      </div>
    </header>
  );
}
