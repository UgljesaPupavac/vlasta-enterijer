import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { siteCopy } from "@/content/copy";
import { contact } from "@/lib/contact";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[var(--color-charcoal-900)] text-[var(--color-cream-100)] pt-16 pb-28 lg:pb-12">
      <Container>
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Logo inverted />
            <p className="mt-4 max-w-sm text-sm text-[var(--color-cream-100)]/70 leading-relaxed">
              {siteCopy.footer.summary}
            </p>
          </div>
          <div>
            <h3 className="text-sm uppercase tracking-[0.2em] text-[var(--color-gold-400)]">
              Sekcije
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {siteCopy.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[var(--color-cream-100)]/80 hover:text-[var(--color-gold-400)] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm uppercase tracking-[0.2em] text-[var(--color-gold-400)]">
              Kontakt
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[var(--color-cream-100)]/80">
              <li>
                <a href={contact.phone.href} className="hover:text-[var(--color-gold-400)]">
                  Telefon: {contact.phone.display}
                </a>
              </li>
              <li>
                <a href={contact.whatsapp.href} className="hover:text-[var(--color-gold-400)]">
                  WhatsApp: {contact.whatsapp.display}
                </a>
              </li>
              <li>
                <a href={contact.viber.href} className="hover:text-[var(--color-gold-400)]">
                  Viber: {contact.viber.display}
                </a>
              </li>
              <li>
                <a href={contact.email.href} className="hover:text-[var(--color-gold-400)]">
                  Email: {contact.email.display}
                </a>
              </li>
              <li className="pt-2 text-[var(--color-cream-100)]/60">
                Radimo na teritoriji cele Srbije.
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[var(--color-cream-100)]/10 pt-6 text-xs text-[var(--color-cream-100)]/55 sm:flex-row sm:items-center">
          <p>
            © {year} {siteCopy.brand}. {siteCopy.footer.rights}
          </p>
          <p>Topao premium enterijer · Cela Srbija</p>
        </div>
      </Container>
    </footer>
  );
}
