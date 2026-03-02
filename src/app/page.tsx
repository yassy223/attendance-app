"use client";

import { useState, useEffect, useCallback } from "react";
import { ABSENCE_CATEGORIES, AbsenceCategory } from "@/types/attendance";
import { loadDay, saveDay } from "@/lib/storage";

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatDate(iso: string) {
  const d = new Date(iso + "T00:00:00");
  const weekdays = ["日", "月", "火", "水", "木", "金", "土"];
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  const w = weekdays[d.getDay()];
  return `${y}年${m}月${day}日（${w}）`;
}

export default function Home() {
  const [date, setDate] = useState(getTodayISO);
  const [counts, setCounts] = useState<Record<AbsenceCategory, number>>({
    flu: 0, covid: 0, cold: 0, other: 0,
  });
  const [saved, setSaved] = useState(false);

  const loadFromStorage = useCallback(() => {
    const rec = loadDay(date);
    setCounts({ ...rec.counts });
    setSaved(false);
  }, [date]);

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  function updateCount(key: AbsenceCategory, value: number) {
    setCounts((prev) => ({ ...prev, [key]: Math.max(0, value) }));
    setSaved(false);
  }

  function handleSave() {
    saveDay(date, { counts });
    setSaved(true);
  }

  const total = Object.values(counts).reduce((sum, v) => sum + v, 0);

  return (
    <div>
      <section className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="mb-1 text-2xl font-bold">出欠入力</h1>
          <p className="text-sm text-muted">{formatDate(date)}</p>
        </div>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="rounded-lg border border-card-border bg-card-bg px-3 py-2 text-sm"
        />
      </section>

      <div className="rounded-xl border border-card-border bg-card-bg p-6">
        <h2 className="mb-6 text-lg font-bold">全校 欠席者数</h2>

        <div className="grid gap-6 sm:grid-cols-2">
          {ABSENCE_CATEGORIES.map((cat) => (
            <div key={cat.key} className="rounded-lg border border-card-border p-4">
              <label className="mb-3 block text-sm font-semibold">
                {cat.emoji} {cat.label}
              </label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => updateCount(cat.key, counts[cat.key] - 1)}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-card-border text-lg font-bold transition-colors hover:bg-background"
                >
                  −
                </button>
                <input
                  type="number"
                  min={0}
                  value={counts[cat.key]}
                  onChange={(e) => updateCount(cat.key, Number(e.target.value))}
                  className="w-20 rounded-lg border border-card-border bg-background px-3 py-2 text-center text-xl font-bold"
                />
                <button
                  type="button"
                  onClick={() => updateCount(cat.key, counts[cat.key] + 1)}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-card-border text-lg font-bold transition-colors hover:bg-background"
                >
                  +
                </button>
                <span className="text-sm text-muted">人</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-lg bg-background p-4 text-sm">
          <span className="text-muted">欠席合計: </span>
          <span className="font-bold">{total}人</span>
          <span className="text-muted">
            （{ABSENCE_CATEGORIES.map(
              (cat) => `${cat.label} ${counts[cat.key]}人`
            ).join(" / ")}）
          </span>
        </div>
      </div>

      <section className="mt-6 flex items-center gap-4">
        <button
          onClick={handleSave}
          className="rounded-lg bg-primary px-6 py-2.5 font-medium text-white transition-opacity hover:opacity-90"
        >
          保存する
        </button>
        {saved && (
          <span className="text-sm font-medium text-status-present">
            保存しました
          </span>
        )}
      </section>
    </div>
  );
}
