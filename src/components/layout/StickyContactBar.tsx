import { ButtonLink } from "@/components/ui/Button";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { contact } from "@/lib/contact";

export function StickyContactBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 lg:hidden"
      role="region"
      aria-label="Brzi kontakt"
    >
      <div className="mx-3 mb-3 rounded-full border border-[var(--color-stone-300)]/60 bg-[var(--color-cream-50)]/95 p-1.5 shadow-[0_10px_30px_-10px_rgba(26,23,20,0.35)] backdrop-blur">
        <div className="grid grid-cols-2 gap-1.5">
          <ButtonLink
            href={contact.phone.href}
            variant="primary"
            size="md"
            className="w-full"
            aria-label="Pozovite nas"
          >
            <PhoneIcon /> Pozovite
          </ButtonLink>
          <ButtonLink
            href={contact.whatsapp.href}
            variant="secondary"
            size="md"
            external
            className="w-full"
            aria-label="WhatsApp poruka"
          >
            <WhatsAppIcon /> WhatsApp
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
