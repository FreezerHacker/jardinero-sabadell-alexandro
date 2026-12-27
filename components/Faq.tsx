import type { Faq as FaqItem } from "@/lib/services";
import { CallButton } from "./CallButton";

export function Faq({ items, title, intro }: { items: FaqItem[]; title: string; intro?: string }) {
  return (
    <section className="section faq" aria-labelledby="faq-title">
      <div className="wrap faq-grid">
        <div className="faq-side">
          <h2 id="faq-title" className="h2">{title}</h2>
          {intro && <p>{intro}</p>}
          <CallButton variant="pine" label="Pregúntanos por teléfono" />
        </div>
        <div className="faq-list">
          {items.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
