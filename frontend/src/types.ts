export type AttendanceLog = {
  id: string;
  memberId: string;
  type: "check-in" | "check-out";
  timestamp: string;
};

export type Member = {
  id: string;
  name: string;
  status: "in" | "out";
  currentCheckInTime: string | null;
  lastCheckInTime: string | null;
  lastCheckOutTime: string | null;
  logs: AttendanceLog[];
};
