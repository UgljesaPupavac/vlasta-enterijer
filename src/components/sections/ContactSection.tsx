import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { PhoneIcon, WhatsAppIcon, CheckIcon } from "@/components/ui/Icons";
import { siteCopy } from "@/content/copy";
import { contact } from "@/lib/contact";
import { ContactForm } from "@/components/forms/ContactForm";

export function ContactSection() {
  return (
    <section id="kontakt" className="bg-[var(--color-cream-100)]/70 py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading {...siteCopy.contactHeading} />
            <div className="mt-8 flex flex-col gap-3">
              <ButtonLink href={contact.phone.href} variant="primary" size="lg" className="w-full sm:w-auto">
                <PhoneIcon /> {siteCopy.hero.primaryCta}
              </ButtonLink>
              <ButtonLink href={contact.whatsapp.href} variant="secondary" size="lg" external className="w-full sm:w-auto">
                <WhatsAppIcon /> Pošaljite WhatsApp/Viber poruku
              </ButtonLink>
            </div>
            <ul className="mt-8 space-y-3 text-sm text-[var(--color-charcoal-800)]/80">
              <li className="flex items-start gap-2">
                <CheckIcon className="mt-1 h-4 w-4 text-[var(--color-gold-500)]" />
                <span>Telefon: <a href={contact.phone.href} className="underline-offset-4 hover:underline">{contact.phone.display}</a></span>
              </li>
              <li className="flex items-start gap-2">
                <CheckIcon className="mt-1 h-4 w-4 text-[var(--color-gold-500)]" />
                <span>WhatsApp: <a href={contact.whatsapp.href} className="underline-offset-4 hover:underline">{contact.whatsapp.display}</a></span>
              </li>
              <li className="flex items-start gap-2">
                <CheckIcon className="mt-1 h-4 w-4 text-[var(--color-gold-500)]" />
                <span>Viber: <a href={contact.viber.href} className="underline-offset-4 hover:underline">{contact.viber.display}</a></span>
              </li>
              <li className="flex items-start gap-2">
                <CheckIcon className="mt-1 h-4 w-4 text-[var(--color-gold-500)]" />
                <span>Email: <a href={contact.email.href} className="underline-offset-4 hover:underline">{contact.email.display}</a></span>
              </li>
            </ul>
            <p className="mt-8 rounded-2xl border border-[var(--color-stone-300)]/70 bg-[var(--color-cream-50)] p-5 text-sm text-[var(--color-charcoal-800)]/80">
              {siteCopy.contactHeading.photoPrompt}
            </p>
            <p className="mt-4 text-sm text-[var(--color-bronze-600)]">
              Radimo na teritoriji cele Srbije.
            </p>
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
