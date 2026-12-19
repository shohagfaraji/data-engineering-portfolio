"use client";

import { useEffect, useState } from "react";

function monthIndex(date: string) {
  const [year, month] = date.split("-").map(Number);
  return year * 12 + month;
}

export function ExperienceDuration({ start, end }: { start: string; end: string | null }) {
  const [today, setToday] = useState("");

  useEffect(() => {
    if (end) return;
    const calendar = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Dhaka" });
    const refresh = () => setToday(calendar.format(new Date()));
    refresh();
    const timer = window.setInterval(refresh, 60_000);
    return () => window.clearInterval(timer);
  }, [end]);

  if (!end && (!today || today < start)) return null;
  // Completed roles include the final listed month. Current roles count elapsed months.
  const months = monthIndex(end || today) - monthIndex(start)
    + (end ? 1 : Number(today.slice(8)) < Number(start.slice(8) || 1) ? -1 : 0);
  const years = Math.floor(months / 12);
  const remainder = months % 12;
  const duration = [
    years > 0 && `${years} year${years === 1 ? "" : "s"}`,
    remainder > 0 && `${remainder} month${remainder === 1 ? "" : "s"}`,
  ].filter(Boolean).join(" ");
  return <span className="experience-duration">{duration || "Less than 1 month"}</span>;
}
