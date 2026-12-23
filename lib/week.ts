export const goals = [
  { id: "build", label: "Build muscle" },
  { id: "lean", label: "Get lean" },
  { id: "stage", label: "Step on stage" },
] as const;
export type Goal = (typeof goals)[number]["id"];

export const dayOptions = [3, 4, 5, 6] as const;
export type Days = (typeof dayOptions)[number];

export type Session = { title: string; kind: "lift" | "easy" | "rest"; load: number };

const lift = (title: string, load: number): Session => ({ title, kind: "lift", load });
const REST: Session = { title: "Rest", kind: "rest", load: 12 };

const splits: Record<Days, (Session | null)[]> = {
  3: [lift("Full body", 84), null, lift("Full body", 72), null, lift("Full body", 92), null, null],
  4: [lift("Upper", 82), lift("Lower", 92), null, lift("Upper", 74), lift("Lower", 84), null, null],
  5: [lift("Push", 80), lift("Pull", 84), lift("Legs", 96), null, lift("Upper", 72), lift("Lower", 82), null],
  6: [lift("Push", 80), lift("Pull", 84), lift("Legs", 96), lift("Push", 68), lift("Pull", 72), lift("Legs", 84), null],
};

const extra: Record<Goal, Session | null> = {
  build: null,
  lean: { title: "Easy cardio", kind: "easy", load: 34 },
  stage: { title: "Posing", kind: "easy", load: 42 },
};

export const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** A sample week. Sunday always stays a full rest day. */
export function sampleWeek(goal: Goal, days: Days): Session[] {
  return splits[days].map((s, i) => s ?? (i < 6 ? (extra[goal] ?? REST) : REST));
}

export const isGoal = (v: unknown): v is Goal => goals.some((g) => g.id === v);
export const toDays = (v: unknown): Days | null => dayOptions.find((d) => String(d) === String(v)) ?? null;
