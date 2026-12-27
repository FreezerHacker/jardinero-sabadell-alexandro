import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Aviso legal | Alexandro",
  alternates: { canonical: "/aviso-legal" },
  robots: { index: false, follow: true },
};

export default function AvisoLegal() {
  return (
    <LegalPage title="Aviso legal" path="/aviso-legal">
      <h2 className="h3">Titular del sitio web</h2>
      <p>
        En cumplimiento de la Ley 34/2002, de servicios de la sociedad de la información y de comercio
        electrónico (LSSI-CE), se informa de los datos del titular de {site.domain.replace("https://", "")}:
      </p>
      <ul>
        <li>Titular: {site.legal.titular}</li>
        <li>NIF: {site.legal.nif}</li>
        <li>Domicilio: {site.legal.direccion}</li>
        <li>Email: {site.email}</li>
        <li>Teléfono: {site.phoneDisplay}</li>
      </ul>
      <h2 className="h3">Uso del sitio</h2>
      <p>
        El acceso a esta web es gratuito y atribuye la condición de usuario. El usuario se compromete a
        hacer un uso adecuado de los contenidos y a no emplearlos para actividades ilícitas.
      </p>
      <h2 className="h3">Propiedad intelectual</h2>
      <p>
        Los textos, diseño, logotipo e imágenes de esta web pertenecen a su titular o se usan con
        autorización. No se permite su reproducción sin permiso.
      </p>
      <h2 className="h3">Responsabilidad</h2>
      <p>
        La información de esta web es orientativa y no sustituye la valoración de cada jardín o
        árbol por un profesional.
      </p>
    </LegalPage>
  );
}
