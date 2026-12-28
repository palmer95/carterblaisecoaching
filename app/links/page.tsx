import Link from "next/link";
import { HeroStage } from "@/components/hero";
import { brand } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/links");

export default function Links() {
  return (
    <div className="links">
      <HeroStage />
      <h1>{brand.name}</h1>
      <ul>
        <li><Link href="/apply">Apply for coaching</Link></li>
        <li><Link href="/coaching">See what is included</Link></li>
        <li><Link href="/#how">How it works</Link></li>
        <li><a href={brand.instagramUrl}>@{brand.instagram}</a></li>
      </ul>
    </div>
  );
}
