"use client";

import { SectionTitle } from "@/components/ui/SectionTitle";
import { codingProfiles, codingProfileStats } from "@/data/portfolio";
import { ArrowUpRight, Code2 } from "lucide-react";
import { useState } from "react";

const activityYears = [2022, 2023, 2024, 2025] as const;
type ActivityYear = (typeof activityYears)[number];

export function CodingProfilesSection() {
  const [activeYear, setActiveYear] = useState<ActivityYear>(2025);

  return (
    <section id="coding-profiles" className="content-section coding-profiles-section">
      <SectionTitle title="My Programming Profiles" icon={Code2} />

      <div className="activity-card">
        <header className="activity-header">
          <div>
            <time>2022 - 2025</time>
            <h3>Competitive Programming Activity</h3>
            <p>Consistent problem-solving practice across online judges and programming contests.</p>
          </div>

          <div className="activity-actions">
            <a href="https://codeforces.com/profile/cse" target="_blank" rel="noreferrer">
              Codeforces Profile <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href="https://github.com/shohagfaraji" target="_blank" rel="noreferrer">
              GitHub Archive <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </header>

        <div className="activity-stats" aria-label="Programming statistics">
          {codingProfileStats.map(({ value, label }) => (
            <div key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>

        <div className="heatmap-heading">
          <div>
            <h4>Codeforces activity</h4>
            <p>Public submission activity by year</p>
          </div>

          <div className="year-tabs" role="tablist" aria-label="Activity year">
            {activityYears.map((year) => (
              <button
                key={year}
                type="button"
                role="tab"
                aria-selected={activeYear === year}
                onClick={() => setActiveYear(year)}
              >
                {year}
              </button>
            ))}
          </div>
        </div>

        <div className="heatmap-frame" role="tabpanel">
          <img
            src={`/images/coding-profiles/codeforces-${activeYear}.png`}
            alt={`Codeforces public activity heatmap for ${activeYear}`}
          />
        </div>

        <p className="heatmap-note">Codeforces submissions are automatically archived on GitHub using Harwest, so the two profiles may show overlapping activity.</p>
      </div>

      <div className="profile-showcase" aria-label="Programming profile links">
        {codingProfiles.map(({ name, handle, url, icon: Icon }) => (
          <a href={url} target="_blank" rel="noreferrer" key={name} aria-label={`${name} profile for ${handle}`}>
            <span className="profile-logo-tile"><Icon aria-hidden="true" /></span>
            <span className="profile-logo-label">
              <strong>{name}</strong>
              <small>{handle}</small>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
