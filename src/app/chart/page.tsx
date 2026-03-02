"use client";

import { useState, useEffect, useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { ABSENCE_CATEGORIES } from "@/types/attendance";
import { loadAll } from "@/lib/storage";

const LINE_COLORS: Record<string, string> = {
  flu: "#ef4444",
  covid: "#22c55e",
  cold: "#f97316",
  other: "#3b82f6",
};

function offsetDate(base: Date, days: number) {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export default function ChartPage() {
  const today = new Date();
  const [startDate, setStartDate] = useState(offsetDate(today, -13));
  const [endDate, setEndDate] = useState(offsetDate(today, 0));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  const chartData = useMemo(() => {
    if (!ready) return [];
    const all = loadAll();
    const dates: string[] = [];
    const cur = new Date(startDate);
    const end = new Date(endDate);
    while (cur <= end) {
      dates.push(cur.toISOString().slice(0, 10));
      cur.setDate(cur.getDate() + 1);
    }

    return dates.map((date) => {
      const record = all[date];
      const row: Record<string, string | number> = {
        date: `${date.slice(5, 7)}/${date.slice(8, 10)}`,
      };
      for (const cat of ABSENCE_CATEGORIES) {
        row[cat.key] = record?.counts[cat.key] ?? 0;
      }
      return row;
    });
  }, [startDate, endDate, ready]);

  return (
    <div>
      <section className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="mb-1 text-2xl font-bold">推移グラフ</h1>
          <p className="text-sm text-muted">
            期間を指定して全校の欠席者数の推移を確認できます
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="rounded-lg border border-card-border bg-card-bg px-3 py-2"
          />
          <span className="text-muted">〜</span>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="rounded-lg border border-card-border bg-card-bg px-3 py-2"
          />
        </div>
      </section>

      <div className="rounded-xl border border-card-border bg-card-bg p-4">
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--card-border)" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} />
            <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--card-bg)",
                border: "1px solid var(--card-border)",
                borderRadius: 8,
                fontSize: 13,
              }}
            />
            <Legend />
            {ABSENCE_CATEGORIES.map((cat) => (
              <Line
                key={cat.key}
                type="monotone"
                dataKey={cat.key}
                name={cat.label}
                stroke={LINE_COLORS[cat.key]}
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
