import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LinkedInIcon } from "@/components/ui/SocialIcons";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { siteConfig, mainServices } from "@/lib/site-config";
import { industryMenu } from "@/lib/nav";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-ink-soft pb-20 sm:pb-0">
      <div className="toran" aria-hidden="true" />
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="font-display text-2xl font-bold text-paper">{siteConfig.displayName}</p>
          <p className="hindi mt-1 text-sm font-semibold text-gold">आपका बिज़नेस, आपकी वेबसाइट</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            Website, mobile app and software developer in Kanpur. I help businesses in Kanpur, Delhi and
            all over India get more customers online. Fixed prices. No hidden charges.
          </p>
          <ul className="mt-5 space-y-2.5 text-sm text-paper">
            <li className="flex items-center gap-2.5">
              <Phone className="size-4 text-gold" aria-hidden="true" />
              <a href={`tel:${siteConfig.phone}`} className="hover:text-gold">
                {siteConfig.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <WhatsAppIcon className="size-4 text-[#128C4A]" />
              <a href={`https://wa.me/${siteConfig.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                WhatsApp chat
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 text-gold" aria-hidden="true" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-gold">
                {siteConfig.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin className="size-4 text-gold" aria-hidden="true" />
              Kanpur, Uttar Pradesh · Serving all India
            </li>
          </ul>
          <a
            href={siteConfig.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="mt-5 inline-flex size-10 items-center justify-center rounded-full border border-line-strong text-paper transition-colors hover:border-gold hover:text-gold"
          >
            <LinkedInIcon className="size-4" />
          </a>
        </div>

        <FooterCol title="Services">
          {mainServices.map((s) => (
            <FooterLink key={s.slug} href={`/services/${s.slug}`}>
              {s.name}
            </FooterLink>
          ))}
          <FooterLink href="/services">All services →</FooterLink>
        </FooterCol>

        <FooterCol title="Industries">
          {industryMenu.slice(0, 7).map((l) => (
            <FooterLink key={l.href} href={l.href}>
              {l.label}
            </FooterLink>
          ))}
          <FooterLink href="/industries">All industries →</FooterLink>
        </FooterCol>

        <FooterCol title="Kanpur & Delhi">
          <FooterLink href="/website-developer-kanpur">Website Developer in Kanpur</FooterLink>
          <FooterLink href="/web-development-company-kanpur">Web Development in Kanpur</FooterLink>
          <FooterLink href="/android-app-development-kanpur">App Development in Kanpur</FooterLink>
          <FooterLink href="/website-developer-delhi">Website Developer in Delhi</FooterLink>
          <FooterLink href="/web-development-company-delhi">Web Development in Delhi</FooterLink>
          <FooterLink href="/locations/lucknow">Lucknow</FooterLink>
          <FooterLink href="/locations">All cities →</FooterLink>
        </FooterCol>
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-col gap-3 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Made with care in India 🇮🇳
          </p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/about" className="hover:text-gold">About</Link>
            <Link href="/pricing" className="hover:text-gold">Pricing</Link>
            <Link href="/portfolio" className="hover:text-gold">Our Work</Link>
            <Link href="/process" className="hover:text-gold">How I Work</Link>
            <Link href="/blog" className="hover:text-gold">Blog</Link>
            <Link href="/faq" className="hover:text-gold">FAQ</Link>
            <Link href="/privacy-policy" className="hover:text-gold">Privacy</Link>
            <Link href="/terms-of-service" className="hover:text-gold">Terms</Link>
          </nav>
        </Container>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mono-label text-gold">{title}</p>
      <ul className="mt-4 space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-sm text-paper/90 transition-colors hover:text-gold">
        {children}
      </Link>
    </li>
  );
}
