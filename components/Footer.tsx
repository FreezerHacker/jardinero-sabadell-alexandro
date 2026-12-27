import Link from "next/link";
import { Logo } from "./Logo";
import { Icon } from "./Icon";
import { fullAddress, mailHref, mapsUrl, site, telHref } from "@/lib/site";
import { services } from "@/lib/services";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Logo inverted />
          <p>
            Jardineros en {site.city} con {site.yearsExperience} años de experiencia: mantenimiento, diseño,
            poda, césped artificial, riego y desbroce.
          </p>
        </div>
        <div>
          <h2 className="footer-title">Servicios</h2>
          <ul className="footer-list">
            {services.map((s) => (
              <li key={s.slug}><Link href={`/servicios/${s.slug}`}>{s.menuName}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="footer-title">Empresa</h2>
          <ul className="footer-list">
            <li><Link href="/sobre-nosotros">Quiénes somos</Link></li>
            <li><Link href="/servicios">Todos los servicios</Link></li>
            <li><Link href="/contacto">Contacto</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="footer-title">Contacto</h2>
          <ul className="footer-list footer-contact">
            <li><Icon name="phone" /><a href={telHref}>{site.phoneDisplay}</a></li>
            <li><Icon name="mail" /><a href={mailHref}>{site.email}</a></li>
            <li><Icon name="pin" /><a href={mapsUrl} target="_blank" rel="noopener">{fullAddress}</a></li>
            <li><Icon name="clock" />{site.hours}</li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <ul>
          <li><Link href="/aviso-legal">Aviso legal</Link></li>
          <li><Link href="/privacidad">Privacidad</Link></li>
          <li><Link href="/cookies">Cookies</Link></li>
        </ul>
      </div>
    </footer>
  );
}
