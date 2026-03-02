import { AttendanceRecord, AbsenceCategory, ABSENCE_CATEGORIES } from "@/types/attendance";

const STORAGE_KEY = "attendance-data";

/** date → record for that day */
export type StorageData = Record<string, AttendanceRecord>;

export function loadAll(): StorageData {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StorageData) : {};
  } catch {
    return {};
  }
}

export function loadDay(date: string): AttendanceRecord {
  const all = loadAll();
  return all[date] ?? zeroCounts();
}

export function saveDay(date: string, record: AttendanceRecord) {
  const all = loadAll();
  all[date] = record;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

export function zeroCounts(): AttendanceRecord {
  const counts = Object.fromEntries(
    ABSENCE_CATEGORIES.map((c) => [c.key, 0])
  ) as Record<AbsenceCategory, number>;
  return { counts };
}
