import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { QuoteSection } from "@/components/QuoteSection";

export const metadata: Metadata = {
  title: "Contacto | Jardinero Sabadell Alexandro",
  description:
    "Contacta con Alexandro, jardinero en Sabadell. Teléfono 931 22 38 83, Carrer de Paco Mutlló 130, de 08:00 a 21:00. Urgencias de árboles 24 h.",
  alternates: { canonical: "/contacto" },
  openGraph: { url: "/contacto" },
};

export default function Contacto() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ href: "/contacto", label: "Contacto" }]} />
          <h1 className="page-title">Contacta con tu jardinero en Sabadell</h1>
          <p className="page-lead">Te atendemos por teléfono, por email o con el formulario.</p>
        </div>
      </section>
      <QuoteSection />
    </>
  );
}
