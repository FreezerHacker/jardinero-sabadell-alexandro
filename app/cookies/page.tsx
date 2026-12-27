import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Política de cookies | Alexandro",
  alternates: { canonical: "/cookies" },
  robots: { index: false, follow: true },
};

export default function Cookies() {
  return (
    <LegalPage title="Política de cookies" path="/cookies">
      <p>
        Esta web no utiliza cookies de análisis, publicidad ni de terceros. Solo podría usar cookies
        técnicas imprescindibles para su funcionamiento, que no requieren consentimiento.
      </p>
      <p>
        Si en el futuro se añaden herramientas de analítica o mapas que instalen cookies, se actualizará
        esta política y se pedirá tu consentimiento antes de activarlas.
      </p>
    </LegalPage>
  );
}
