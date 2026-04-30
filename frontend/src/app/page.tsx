"use client";

import { useEffect, useMemo, useState } from "react";
import { AddMemberForm } from "@/components/AddMemberForm";
import { Header } from "@/components/Header";
import { MemberCard } from "@/components/MemberCard";
import type { Member } from "@/types";
import { loadMembers, saveMembers } from "@/utils/storage";
import { createAttendanceLog } from "@/utils/time";

export default function HomePage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [now, setNow] = useState(() => new Date());
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setMembers(loadMembers());
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => window.clearInterval(timerId);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      saveMembers(members);
    }
  }, [isLoaded, members]);

  const activeCount = useMemo(
    () => members.filter((member) => member.status === "in").length,
    [members],
  );

  function handleAddMember(name: string): boolean {
    const trimmedName = name.trim();

    if (!trimmedName || members.some((member) => member.name === trimmedName)) {
      return false;
    }

    setMembers((currentMembers) => [
      ...currentMembers,
      {
        id: `member-${Date.now()}-${crypto.randomUUID()}`,
        name: trimmedName,
        status: "out",
        currentCheckInTime: null,
        lastCheckInTime: null,
        lastCheckOutTime: null,
        logs: [],
      },
    ]);

    return true;
  }

  function handleToggleStatus(memberId: string) {
    const actionTime = new Date();

    setNow(actionTime);
    setMembers((currentMembers) =>
      currentMembers.map((member) => {
        if (member.id !== memberId) {
          return member;
        }

        if (member.status === "out") {
          const checkInLog = createAttendanceLog(member.id, "check-in", actionTime);

          return {
            ...member,
            status: "in",
            currentCheckInTime: checkInLog.timestamp,
            lastCheckInTime: checkInLog.timestamp,
            logs: [...member.logs, checkInLog],
          };
        }

        const checkOutLog = createAttendanceLog(member.id, "check-out", actionTime);

        return {
          ...member,
          status: "out",
          currentCheckInTime: null,
          lastCheckOutTime: checkOutLog.timestamp,
          logs: [...member.logs, checkOutLog],
        };
      }),
    );
  }

  function handleRenameMember(memberId: string, name: string): boolean {
    const trimmedName = name.trim();

    if (!trimmedName) {
      return false;
    }

    setMembers((currentMembers) =>
      currentMembers.map((member) =>
        member.id === memberId ? { ...member, name: trimmedName } : member,
      ),
    );

    return true;
  }

  function handleDeleteMember(memberId: string) {
    const member = members.find((currentMember) => currentMember.id === memberId);

    if (!member) {
      return;
    }

    if (!window.confirm(`${member.name}を削除しますか？`)) {
      return;
    }

    setMembers((currentMembers) =>
      currentMembers.filter((currentMember) => currentMember.id !== memberId),
    );
  }

  function handleCheckOutAll() {
    if (activeCount === 0 || !window.confirm("現在在室中のメンバー全員を退室にしますか？")) {
      return;
    }

    const actionTime = new Date();

    setNow(actionTime);
    setMembers((currentMembers) =>
      currentMembers.map((member) => {
        if (member.status === "out") {
          return member;
        }

        const checkOutLog = createAttendanceLog(member.id, "check-out", actionTime);

        return {
          ...member,
          status: "out",
          currentCheckInTime: null,
          lastCheckOutTime: checkOutLog.timestamp,
          logs: [...member.logs, checkOutLog],
        };
      }),
    );
  }

  return (
    <main className="attendance-page">
      <div className="attendance-shell">
        <Header
          now={now}
          activeCount={activeCount}
          totalCount={members.length}
          onCheckOutAll={handleCheckOutAll}
          hasActiveMembers={activeCount > 0}
        />
        <AddMemberForm onAddMember={handleAddMember} />
        <section className="member-grid" aria-label="メンバー一覧">
          {members.map((member) => (
            <MemberCard
              key={member.id}
              member={member}
              now={now}
              onToggleStatus={handleToggleStatus}
              onRenameMember={handleRenameMember}
              onDeleteMember={handleDeleteMember}
            />
          ))}
        </section>
      </div>
    </main>
  );
}
