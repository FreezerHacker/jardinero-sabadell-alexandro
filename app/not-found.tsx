import Link from "next/link";
import { CallButton } from "@/components/CallButton";

export default function NotFound() {
  return (
    <section className="page-hero not-found">
      <div className="wrap">
        <h1 className="page-title">Esta página no existe</h1>
        <p className="page-lead">
          Puede que el enlace esté mal o que la página se haya movido. Vuelve al inicio o llámanos si
          necesitas un jardinero.
        </p>
        <div className="hero-actions">
          <Link href="/" className="btn btn-outline">Volver al inicio</Link>
          <CallButton />
        </div>
      </div>
    </section>
  );
}
