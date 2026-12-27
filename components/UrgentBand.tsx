import { CallButton } from "./CallButton";

export function UrgentBand() {
  return (
    <section className="urgent" aria-label="Urgencias de árboles">
      <div className="wrap urgent-inner">
        <p>
          <strong>¿Un árbol caído tras el temporal?</strong> Atendemos urgencias de árboles en Sabadell las
          24 horas.
        </p>
        <CallButton variant="pine" />
      </div>
    </section>
  );
}
