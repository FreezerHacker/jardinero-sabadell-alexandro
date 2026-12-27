import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallButton } from "@/components/CallButton";
import { Faq } from "@/components/Faq";
import { QuoteSection } from "@/components/QuoteSection";
import { JsonLd } from "@/components/JsonLd";
import { Icon } from "@/components/Icon";
import { getService, services } from "@/lib/services";
import { absoluteUrl, site, telHref } from "@/lib/site";
import { businessId } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: `/servicios/${s.slug}` },
    openGraph: { url: `/servicios/${s.slug}`, title: s.metaTitle, description: s.metaDescription },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const others = services.filter((o) => o.slug !== s.slug);

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { href: "/servicios", label: "Servicios" },
              { href: `/servicios/${s.slug}`, label: s.menuName },
            ]}
          />
          <h1 className="page-title">{s.h1}</h1>
          <p className="page-lead">{s.lead}</p>
          <div className="hero-actions">
            <CallButton />
            <Link href="#presupuesto" className="btn btn-outline-light">Pedir presupuesto</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap svc-detail">
          <div className="svc-detail-text">
            {s.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <h2 className="h3">{s.problemsTitle}</h2>
            <ul className="check-list">
              {s.problems.map((p) => (
                <li key={p}><Icon name="check" />{p}</li>
              ))}
            </ul>
          </div>
          <aside className="svc-aside">
            <div className="svc-aside-img">
              <Image src={s.image} alt={s.imageAlt} width={900} height={600} priority sizes="(max-width: 960px) 100vw, 40vw" />
            </div>
            <div className="svc-aside-box">
              <h2 className="h3">Qué incluye</h2>
              <ul className="check-list">
                {s.includes.map((p) => (
                  <li key={p}><Icon name="check" />{p}</li>
                ))}
              </ul>
              <a href={telHref} className="aside-call">
                <Icon name="phone" />
                <span>
                  <span>Llámanos ahora</span>
                  <strong>{site.phoneDisplay}</strong>
                </span>
              </a>
            </div>
          </aside>
        </div>
      </section>

      <Faq items={s.faqs} title={`Dudas sobre ${s.menuName.toLowerCase()}`} />

      <section className="section more-svc" aria-labelledby="more-title">
        <div className="wrap">
          <h2 id="more-title" className="h3">Más servicios de jardinería en {site.city}</h2>
          <ul className="pill-links">
            {others.map((o) => (
              <li key={o.slug}><Link href={`/servicios/${o.slug}`}>{o.menuName}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <QuoteSection defaultService={s.menuName} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.name,
          serviceType: s.name,
          url: absoluteUrl(`/servicios/${s.slug}`),
          areaServed: { "@type": "City", name: site.city },
          provider: { "@id": businessId },
        }}
      />
    </>
  );
}
