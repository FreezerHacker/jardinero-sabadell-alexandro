import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ServiceCard } from "@/components/ServiceCard";
import { QuoteSection } from "@/components/QuoteSection";
import { UrgentBand } from "@/components/UrgentBand";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Servicios de jardinería en Sabadell | Jardinero Alexandro",
  description:
    "Mantenimiento y diseño de jardines, poda, poda en altura, limpieza, césped artificial, riego automático y desbroce en Sabadell.",
  alternates: { canonical: "/servicios" },
  openGraph: { url: "/servicios" },
};

export default function Servicios() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ href: "/servicios", label: "Servicios" }]} />
          <h1 className="page-title">Servicios de jardinería en Sabadell</h1>
          <p className="page-lead">
            Todo lo que hacemos en jardines, patios, terrazas, comunidades y parcelas de Sabadell. Si tu caso
            no aparece, llámanos.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap svc-grid">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} as="h2" />
          ))}
        </div>
      </section>
      <UrgentBand />
      <QuoteSection />
    </>
  );
}
