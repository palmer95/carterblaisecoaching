import type { Metadata } from "next";
import { LegalPage } from "@/components/legal";
import { brand, legal } from "@/content/site";
export const metadata: Metadata = { title: "Terms" };
export default function Terms() {
  return (
    <LegalPage title="Terms">
      <h2>Who we are</h2>
      <p>{legal.businessName ?? brand.name} runs this website and provides online fitness coaching.</p>
      <h2>Who can apply</h2>
      <p>You must be 18 or over. Sending an application does not guarantee a place.</p>
      <h2>Your health</h2>
      <p>Coaching is not medical advice, diagnosis or treatment. Talk to a doctor before you change how you train or eat, and stop if something feels wrong.</p>
      <h2>Results</h2>
      <p>Results depend on many things, including your effort, starting point and health. We do not promise a specific result.</p>
      <h2>Payment</h2>
      <p>You pay only after your application is accepted. The price, renewal dates and how to cancel are shown before you pay.</p>
    </LegalPage>
  );
}
