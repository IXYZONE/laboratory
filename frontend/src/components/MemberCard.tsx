import { type FormEvent, useState } from "react";
import type { Member } from "@/types";
import { calculateTodayAttendanceMs, formatDateTime, formatDuration } from "@/utils/time";

type MemberCardProps = {
  member: Member;
  now: Date;
  onToggleStatus: (memberId: string) => void;
  onRenameMember: (memberId: string, name: string) => boolean;
  onDeleteMember: (memberId: string) => void;
};

export function MemberCard({
  member,
  now,
  onToggleStatus,
  onRenameMember,
  onDeleteMember,
}: MemberCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editingName, setEditingName] = useState(member.name);
  const [error, setError] = useState<string | null>(null);
  const isInLab = member.status === "in";
  const todayAttendance = calculateTodayAttendanceMs(member, now);

  function handleRename(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const didRename = onRenameMember(member.id, editingName);

    if (!didRename) {
      setError("空文字には変更できません。");
      return;
    }

    setError(null);
    setIsEditing(false);
  }

  function handleCancelEdit() {
    setEditingName(member.name);
    setError(null);
    setIsEditing(false);
  }

  return (
    <article className={`member-card member-card--${member.status}`}>
      <div className="member-card__header">
        {isEditing ? (
          <form className="member-card__edit" onSubmit={handleRename}>
            <input
              type="text"
              value={editingName}
              onChange={(event) => setEditingName(event.target.value)}
              aria-label={`${member.name}の名前`}
            />
            <button type="submit">保存</button>
            <button type="button" onClick={handleCancelEdit}>
              戻る
            </button>
          </form>
        ) : (
          <>
            <h2>{member.name}</h2>
            <span className="member-card__status">{isInLab ? "在室中" : "不在"}</span>
          </>
        )}
      </div>

      {error ? <p className="member-card__error">{error}</p> : null}

      <dl className="member-card__details">
        <div>
          <dt>本日の在籍時間</dt>
          <dd>{formatDuration(todayAttendance)}</dd>
        </div>
        <div>
          <dt>最終入室時刻</dt>
          <dd>{formatDateTime(member.lastCheckInTime)}</dd>
        </div>
        <div>
          <dt>最終退室時刻</dt>
          <dd>{formatDateTime(member.lastCheckOutTime)}</dd>
        </div>
      </dl>

      <div className="member-card__actions">
        <button type="button" className="primary-button" onClick={() => onToggleStatus(member.id)}>
          {isInLab ? "退室する" : "入室する"}
        </button>
        <button type="button" onClick={() => setIsEditing(true)}>
          編集
        </button>
        <button type="button" className="danger-button" onClick={() => onDeleteMember(member.id)}>
          削除
        </button>
      </div>
    </article>
  );
}
