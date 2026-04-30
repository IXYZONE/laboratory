import type { AttendanceLog, Member } from "@/types";

export function formatClock(date: Date): string {
  return new Intl.DateTimeFormat("ja-JP", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(date);
}

export function formatDateTime(timestamp: string | null): string {
  if (!timestamp) {
    return "-";
  }

  return new Intl.DateTimeFormat("ja-JP", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(timestamp));
}

export function formatDuration(milliseconds: number): string {
  const totalMinutes = Math.floor(milliseconds / 60_000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours === 0) {
    return `${minutes}分`;
  }

  return `${hours}時間${minutes.toString().padStart(2, "0")}分`;
}

export function calculateTodayAttendanceMs(member: Member, now: Date): number {
  const todayLogs = member.logs
    .filter((log) => isSameLocalDate(new Date(log.timestamp), now))
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

  let totalMilliseconds = 0;
  let openCheckIn: Date | null = null;

  for (const log of todayLogs) {
    const logTime = new Date(log.timestamp);

    if (log.type === "check-in") {
      openCheckIn = logTime;
      continue;
    }

    if (openCheckIn) {
      totalMilliseconds += Math.max(0, logTime.getTime() - openCheckIn.getTime());
      openCheckIn = null;
    }
  }

  if (member.status === "in" && openCheckIn) {
    totalMilliseconds += Math.max(0, now.getTime() - openCheckIn.getTime());
  }

  return totalMilliseconds;
}

export function createAttendanceLog(memberId: string, type: AttendanceLog["type"], now: Date) {
  return {
    id: `${memberId}-${type}-${now.getTime()}-${crypto.randomUUID()}`,
    memberId,
    type,
    timestamp: now.toISOString(),
  };
}

function isSameLocalDate(date: Date, baseDate: Date): boolean {
  return (
    date.getFullYear() === baseDate.getFullYear() &&
    date.getMonth() === baseDate.getMonth() &&
    date.getDate() === baseDate.getDate()
  );
}
