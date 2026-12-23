import { ApplyLink } from "@/components/ui";
export default function NotFound() {
  return (
    <section className="page-head">
      <div className="wrap">
        <h1>Failed rep.</h1>
        <p className="lead" style={{ marginBottom: 28 }}>That page is not here. Rack it and try another one.</p>
        <ApplyLink href="/">Back to the start</ApplyLink>
      </div>
    </section>
  );
}
