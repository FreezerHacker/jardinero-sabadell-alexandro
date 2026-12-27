import { Icon } from "./Icon";
import { site, telHref } from "@/lib/site";

export function MobileCallBar() {
  return (
    <a href={telHref} className="mobile-bar">
      <Icon name="phone" />
      <span>Llamar al {site.phoneDisplay}</span>
    </a>
  );
}
