import type { Metadata } from "next";
import { ApplyForm } from "@/components/apply-form";
import { offers } from "@/content/site";
import { isGoal, toDays } from "@/lib/week";

export const metadata: Metadata = { title: "Apply", description: "Seven quick steps. No payment and no commitment." };

export default async function Apply({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const q = await searchParams;
  const start: Record<string, string> = {};
  if (isGoal(q.goal)) start.goal = q.goal;
  const days = toDays(q.days);
  if (days) start.days = String(days);
  if (offers.some((o) => o.id === q.offer)) start.offer = q.offer as string;
  return <ApplyForm start={start} />;
}
