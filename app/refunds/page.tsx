import type { Metadata } from "next";
import { LegalPage } from "@/components/legal";
import { Draft } from "@/components/ui";
import { legal } from "@/content/site";
export const metadata: Metadata = { title: "Refunds" };
export default function Refunds() {
  return (
    <LegalPage title="Refunds">
      <h2>Refunds and cancelling</h2>
      {legal.refundPolicy ? <p>{legal.refundPolicy}</p> : <Draft>Carter to decide the refund and cancellation policy</Draft>}
    </LegalPage>
  );
}
