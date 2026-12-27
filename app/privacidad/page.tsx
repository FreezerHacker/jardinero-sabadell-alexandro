import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidad | Alexandro",
  alternates: { canonical: "/privacidad" },
  robots: { index: false, follow: true },
};

export default function Privacidad() {
  return (
    <LegalPage title="Política de privacidad" path="/privacidad">
      <h2 className="h3">Responsable del tratamiento</h2>
      <p>
        {site.legal.titular}, NIF {site.legal.nif}, con domicilio en {site.legal.direccion}. Contacto:{" "}
        {site.email}.
      </p>
      <h2 className="h3">Qué datos tratamos y para qué</h2>
      <p>
        Los datos que nos envías por el formulario o por teléfono (nombre, teléfono, barrio y mensaje) se
        usan solo para responder a tu consulta y, si nos contratas, para prestar el servicio.
      </p>
      <h2 className="h3">Base legal</h2>
      <p>
        Tu consentimiento al enviar el formulario y, en su caso, la ejecución del servicio que nos
        solicitas.
      </p>
      <h2 className="h3">Conservación</h2>
      <p>
        Conservamos los datos el tiempo necesario para atender tu consulta y durante los plazos que
        exija la ley si llegamos a prestarte un servicio.
      </p>
      <h2 className="h3">Destinatarios</h2>
      <p>No cedemos tus datos a terceros salvo obligación legal.</p>
      <h2 className="h3">Tus derechos</h2>
      <p>
        Puedes pedir el acceso, la rectificación, la supresión, la oposición, la limitación o la
        portabilidad de tus datos escribiendo a {site.email}. También puedes reclamar ante la Agencia
        Española de Protección de Datos (aepd.es).
      </p>
    </LegalPage>
  );
}
