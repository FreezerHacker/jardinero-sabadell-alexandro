import Image from "next/image";
import Link from "next/link";
import { Icon } from "./Icon";
import type { Service } from "@/lib/services";

export function ServiceCard({ service, as = "h3" }: { service: Service; as?: "h2" | "h3" }) {
  const H = as;
  return (
    <article className="svc">
      <div className="svc-img">
        <Image src={service.image} alt={service.imageAlt} width={600} height={600} sizes="(max-width: 760px) 40vw, 240px" />
      </div>
      <div className="svc-body">
        <H className="svc-title">
          <Link href={`/servicios/${service.slug}`} className="stretched">{service.menuName}</Link>
        </H>
        <p>{service.short}</p>
        <span className="svc-more" aria-hidden="true">Más información <Icon name="arrow" /></span>
      </div>
    </article>
  );
}
