import type { Metadata } from "next";
import { LegalPage } from "@/components/legal";
import { brand } from "@/content/site";
export const metadata: Metadata = { title: "Privacy" };
export default function Privacy() {
  return (
    <LegalPage title="Privacy">
      <h2>What we collect</h2>
      <p>When you apply, we collect your name, email address, Instagram handle if you give it, and your answers.</p>
      <h2>Why we collect it</h2>
      <p>To decide whether coaching is a good fit and to reply to you. We do not sell your information.</p>
      <h2>Who handles it</h2>
      <p>{brand.name} reads your application. An email provider delivers it. A hosting provider runs this website.</p>
      <h2>Your choices</h2>
      <p>You can ask to see, correct or delete your information at any time. {brand.email ? `Write to ${brand.email}.` : "The contact address will be listed here before launch."}</p>
      <h2>Health information</h2>
      <p>Please do not put medical details in the application.</p>
    </LegalPage>
  );
}
