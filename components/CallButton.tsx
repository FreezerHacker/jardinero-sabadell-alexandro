import { Icon } from "./Icon";
import { site, telHref } from "@/lib/site";

type Props = { variant?: "mustard" | "pine" | "outline" | "outline-light"; label?: string };

export function CallButton({ variant = "mustard", label }: Props) {
  return (
    <a className={`btn btn-${variant}`} href={telHref}>
      <Icon name="phone" className="btn-icon" />
      <span>{label ?? `Llamar al ${site.phoneDisplay}`}</span>
    </a>
  );
}
