"use client";
import { useState } from "react";
import { dayOptions, goals, sampleWeek, weekdays, type Days, type Goal } from "@/lib/week";
import { ApplyLink } from "./ui";

export function WeekBuilder() {
  const [goal, setGoal] = useState<Goal>("build");
  const [days, setDays] = useState<Days>(4);
  const week = sampleWeek(goal, days);
  return (
    <div className="week">
      <div className="picks">
        <fieldset>
          <legend>I want to</legend>
          {goals.map((g) => (
            <button key={g.id} type="button" aria-pressed={goal === g.id} onClick={() => setGoal(g.id)}>
              {g.label}
            </button>
          ))}
        </fieldset>
        <fieldset>
          <legend>Days I can train</legend>
          {dayOptions.map((d) => (
            <button key={d} type="button" aria-pressed={days === d} onClick={() => setDays(d)}>
              {d}
            </button>
          ))}
        </fieldset>
      </div>
      <ol className="bars">
        {week.map((s, i) => (
          <li key={weekdays[i]} className={s.kind}>
            <div style={{ "--load": `${s.load}%` } as React.CSSProperties} />
            <p>
              <span>{weekdays[i]}</span> {s.title}
            </p>
          </li>
        ))}
      </ol>
      <div className="after">
        <p>This is only a sample. Taller bars mean harder sessions. Carter writes your real plan for you.</p>
        <ApplyLink href={`/apply?goal=${goal}&days=${days}`}>Apply with this week</ApplyLink>
      </div>
    </div>
  );
}
