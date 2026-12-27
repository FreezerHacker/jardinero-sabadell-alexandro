import { ContactForm } from "./ContactForm";
import { Icon } from "./Icon";
import { fullAddress, mailHref, mapsUrl, site, telHref } from "@/lib/site";

export function QuoteSection({ defaultService }: { defaultService?: string }) {
  return (
    <section className="quote" id="presupuesto" aria-labelledby="quote-title">
      <div className="wrap quote-grid">
        <div className="quote-card">
          <h2 id="quote-title" className="h3">Pide presupuesto sin compromiso</h2>
          <p className="quote-card-lead">Déjanos tus datos y te llamamos para ver tu jardín.</p>
          <ContactForm defaultService={defaultService} />
        </div>
        <div className="quote-info">
          <h2 className="h2">Tu jardinero en {site.city}</h2>
          <p>Llámanos, escríbenos o pásate por Paco Mutlló. Te atendemos de 08:00 a 21:00.</p>
          <ul className="quote-list">
            <li>
              <span className="quote-ico"><Icon name="phone" /></span>
              <span><span>Teléfono</span><a href={telHref}>{site.phoneDisplay}</a></span>
            </li>
            <li>
              <span className="quote-ico"><Icon name="pin" /></span>
              <span><span>Dirección</span><a href={mapsUrl} target="_blank" rel="noopener">{fullAddress}</a></span>
            </li>
            <li>
              <span className="quote-ico"><Icon name="clock" /></span>
              <span><span>Horario</span><strong>{site.hours}</strong></span>
            </li>
            <li>
              <span className="quote-ico"><Icon name="mail" /></span>
              <span><span>Email</span><a href={mailHref}>{site.email}</a></span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
