import type { Member } from "@/types";

export const MEMBERS_STORAGE_KEY = "lab-attendance-members";

const initialMemberNames = [
  "メンバー1",
  "メンバー2",
  "メンバー3",
  "メンバー4",
  "メンバー5",
  "メンバー6",
  "メンバー7",
  "メンバー8",
  "メンバー9",
  "メンバー10",
];

export function createInitialMembers(): Member[] {
  return initialMemberNames.map((name, index) => ({
    id: `initial-member-${index + 1}`,
    name,
    status: "out",
    currentCheckInTime: null,
    lastCheckInTime: null,
    lastCheckOutTime: null,
    logs: [],
  }));
}

export function loadMembers(): Member[] {
  if (typeof window === "undefined") {
    return createInitialMembers();
  }

  const storedMembers = window.localStorage.getItem(MEMBERS_STORAGE_KEY);

  if (!storedMembers) {
    return createInitialMembers();
  }

  try {
    const parsedMembers = JSON.parse(storedMembers) as Member[];

    if (!Array.isArray(parsedMembers)) {
      return createInitialMembers();
    }

    return parsedMembers;
  } catch {
    return createInitialMembers();
  }
}

export function saveMembers(members: Member[]): void {
  window.localStorage.setItem(MEMBERS_STORAGE_KEY, JSON.stringify(members));
}
