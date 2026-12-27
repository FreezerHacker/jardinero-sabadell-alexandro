import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CallButton } from "@/components/CallButton";
import { ServiceCard } from "@/components/ServiceCard";
import { Faq } from "@/components/Faq";
import { QuoteSection } from "@/components/QuoteSection";
import { UrgentBand } from "@/components/UrgentBand";
import { Icon } from "@/components/Icon";
import { services, homeFaqs } from "@/lib/services";
import { barrios, fullAddress, mapsUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Jardinero en Sabadell | Alexandro",
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

const promises = [
  "Vemos tu jardín antes de proponerte nada.",
  "Elegimos plantas y cuidados según el sol, la tierra y el agua.",
  "Trabajamos limpio y nos llevamos todos los restos.",
  "Atendemos urgencias de árboles a cualquier hora.",
];

const steps = [
  { title: "Nos llamas o escribes", text: "Cuéntanos qué necesita tu jardín, terraza o parcela." },
  { title: "Visitamos el espacio", text: "Vemos las plantas, el suelo, la luz y el riego." },
  { title: "Presupuesto claro", text: "Te detallamos el trabajo para que decidas con calma." },
  { title: "Jardín a punto", text: "Hacemos el trabajo y lo dejamos todo recogido." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="hero-tag"><Icon name="leaf" /> {site.yearsExperience} años cuidando jardines en Sabadell</p>
            <h1 className="hero-title">Jardinero en Sabadell</h1>
            <p className="hero-lead">
              Mantenimiento y diseño de jardines, poda de árboles, césped artificial, riego automático y
              desbroce de terrenos. Para casas, comunidades y empresas de toda la ciudad.
            </p>
            <div className="hero-actions">
              <CallButton />
              <Link href="#presupuesto" className="btn btn-outline-light">Pedir presupuesto</Link>
            </div>
            <ul className="hero-chips">
              <li><Icon name="clock" /> De 08:00 a 21:00</li>
              <li><Icon name="tree" /> Urgencias de árboles 24 h</li>
              <li><Icon name="pin" /> Todo {site.city}</li>
            </ul>
          </div>
          <figure className="hero-media">
            <div className="hero-photo">
              <Image
                src="/images/hero.webp"
                alt="Jardinero de Alexandro trabajando en un jardín de Sabadell"
                width={1000}
                height={1100}
                priority
                sizes="(max-width: 960px) 92vw, 44vw"
              />
            </div>
            <figcaption className="hero-card">
              <strong>{site.name}</strong>
              <a href={mapsUrl} target="_blank" rel="noopener">
                <Icon name="pin" /> {fullAddress}
              </a>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section services-home" aria-labelledby="svc-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="svc-title" className="h2">Servicios de jardinería en Sabadell</h2>
            <p>Desde el corte de césped de cada mes hasta un jardín completamente nuevo. Elige lo que necesitas.</p>
          </div>
          <div className="svc-grid">
            {services.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      <UrgentBand />

      <section className="section about-home" aria-labelledby="about-title">
        <div className="wrap about-home-grid">
          <div className="about-home-media">
            <Image
              src="/images/nosotros.webp"
              alt="Herramientas de jardinería en un jardín"
              width={900}
              height={1000}
              sizes="(max-width: 960px) 100vw, 42vw"
            />
            <div className="about-years">
              <strong>{site.yearsExperience}</strong>
              <span>años de oficio</span>
            </div>
          </div>
          <div className="about-home-copy">
            <h2 id="about-title" className="h2">Jardineros de Sabadell, de los de toda la vida</h2>
            <p>
              Somos Alexandro y llevamos {site.yearsExperience} años trabajando en jardines del Vallès.
              Conocemos el clima, las plantas que aguantan el verano y los cuidados que necesita cada
              jardín según la época.
            </p>
            <ul className="promise-list">
              {promises.map((p) => (
                <li key={p}><Icon name="check" />{p}</li>
              ))}
            </ul>
            <Link href="/sobre-nosotros" className="text-link">
              Conoce quiénes somos <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section process" aria-labelledby="process-title">
        <div className="wrap process-grid">
          <div>
            <h2 id="process-title" className="h2">Cómo trabajamos</h2>
            <ol className="timeline">
              {steps.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <aside className="process-card">
            <Icon name="pin" className="process-card-icon" />
            <h3>Estamos en Paco Mutlló</h3>
            <p>{fullAddress}</p>
            <p>{site.hours}</p>
            <a href={mapsUrl} target="_blank" rel="noopener" className="btn btn-mustard">Ver en Google Maps</a>
          </aside>
        </div>
      </section>

      <section className="section zones" aria-labelledby="zones-title">
        <div className="wrap">
          <div className="section-head center">
            <h2 id="zones-title" className="h2">Jardinero en todos los barrios de Sabadell</h2>
            <p>Trabajamos en toda la ciudad. Estos son algunos de los barrios donde nos verás a menudo.</p>
          </div>
          <ul className="zone-chips">
            {barrios.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </section>

      <Faq items={homeFaqs} title="Dudas habituales" intro="Lo que más nos preguntan antes de llamarnos." />

      <QuoteSection />
    </>
  );
}
