import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { QuoteSection } from "@/components/QuoteSection";
import { barrios, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Quiénes somos | Jardinero Sabadell Alexandro",
  description:
    "Alexandro: jardineros en Sabadell con 27 años de experiencia. Mantenimiento, diseño, poda y desbroce para casas, comunidades y empresas.",
  alternates: { canonical: "/sobre-nosotros" },
  openGraph: { url: "/sobre-nosotros" },
};

export default function SobreNosotros() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ href: "/sobre-nosotros", label: "Quiénes somos" }]} />
          <h1 className="page-title">{site.yearsExperience} años de jardinería en Sabadell</h1>
          <p className="page-lead">
            Alexandro es un servicio de jardinería de {site.city} para casas, comunidades, empresas y
            parcelas.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap about-page">
          <div className="prose">
            <h2 className="h3">Nuestra manera de trabajar</h2>
            <p>
              Llevamos {site.yearsExperience} años cuidando jardines y hemos aprendido que lo importante es
              escuchar primero: cómo usas el jardín, cuánto tiempo quieres dedicarle y qué te gustaría
              cambiar.
            </p>
            <p>
              A partir de ahí elegimos los cuidados y las plantas adecuadas, trabajamos con limpieza y nos
              llevamos los restos al acabar.
            </p>
            <h2 className="h3">Qué hacemos</h2>
            <p>
              Mantenimiento y diseño de jardines, poda de árboles y poda en altura, limpieza de jardines,
              césped artificial, riego automático, desbroce de terrenos y urgencias de árboles las 24 horas.
            </p>
            <h2 className="h3">Dónde trabajamos</h2>
            <p>En todo {site.city}: {barrios.slice(0, 10).join(", ")} y el resto de barrios.</p>
          </div>
          <div className="about-page-img">
            <Image src="/images/nosotros.webp" alt="Herramientas de jardinería" width={900} height={1000} sizes="(max-width: 960px) 100vw, 40vw" />
          </div>
        </div>
      </section>
      <QuoteSection />
    </>
  );
}
