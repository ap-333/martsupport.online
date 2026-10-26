import { Phone } from "lucide-react";
import { site } from "@/config/site";

type Props = {
  /** Where on the site this button sits; exposed as data attribute for measurement. */
  location: string;
  label?: string;
  className?: string;
  showNumber?: boolean;
};

/** The single call button used across the site. Always a plain tel: link. */
export default function PhoneCTA({ location, label = site.cta.primary, className = "", showNumber = false }: Props) {
  return (
    <a
      href={site.phone.href}
      data-cta="call"
      data-cta-location={location}
      className={`btn-call ${className}`}
    >
      <Phone className="h-5 w-5" aria-hidden="true" />
      <span>{label}</span>
      {showNumber && <span className="sr-only">{site.phone.display}</span>}
    </a>
  );
}
