import { LegalPage } from "@/components/legal";
import { Draft } from "@/components/ui";
import { legal } from "@/content/site";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("/refunds");
export default function Refunds() {
  return (
    <LegalPage title="Refunds">
      <h2>Refunds and cancelling</h2>
      {legal.refundPolicy ? <p>{legal.refundPolicy}</p> : <Draft>Carter to decide the refund and cancellation policy</Draft>}
    </LegalPage>
  );
}
