export const ABSENCE_CATEGORIES = [
  { key: "flu", label: "インフルエンザ", emoji: "🤒" },
  { key: "covid", label: "コロナ", emoji: "😷" },
  { key: "cold", label: "かぜ症状", emoji: "🤧" },
  { key: "other", label: "それ以外", emoji: "📋" },
] as const;

export type AbsenceCategory = (typeof ABSENCE_CATEGORIES)[number]["key"];

export type AttendanceRecord = {
  counts: Record<AbsenceCategory, number>;
};
