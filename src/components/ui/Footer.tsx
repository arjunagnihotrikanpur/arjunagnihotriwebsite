import Link from "next/link";
import { LinkedInIcon } from "@/components/ui/SocialIcons";
import { Container } from "@/components/ui/Container";
import { siteConfig, services, serviceAreas } from "@/lib/site-config";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink-soft pb-14 sm:pb-0">
      <Container className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-6">
        <div className="sm:col-span-2 lg:col-span-2">
          <p className="font-display text-xl font-bold text-paper">{siteConfig.brand}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            Engineered web, app, and AI systems for businesses in Kanpur, Lucknow, and
            Delhi. Built to perform — not just to load.
          </p>
          <div className="mt-6 flex items-center gap-4 text-muted">
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-gold transition-colors"
            >
              <LinkedInIcon className="size-5" />
            </a>
          </div>
        </div>

        <div>
          <p className="mono-label text-muted-dim">Company</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link href="/about" className="text-paper hover:text-gold transition-colors">
                About
              </Link>
            </li>
            <li>
              <Link href="/portfolio" className="text-paper hover:text-gold transition-colors">
                Portfolio
              </Link>
            </li>
            <li>
              <Link href="/blog" className="text-paper hover:text-gold transition-colors">
                Blog
              </Link>
            </li>
            <li>
              <Link href="/inquiry" className="text-paper hover:text-gold transition-colors">
                Start a Project
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="mono-label text-muted-dim">Services</p>
          <ul className="mt-4 space-y-3 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="text-paper hover:text-gold transition-colors"
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mono-label text-muted-dim">Locations</p>
          <ul className="mt-4 space-y-3 text-sm">
            {serviceAreas
              .filter((area) => area.live)
              .map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/locations/${area.slug}`}
                    className="text-paper hover:text-gold transition-colors"
                  >
                    {area.city === "Kanpur" ? "Web Dev in Kanpur" : `Services in ${area.city}`}
                  </Link>
                </li>
              ))}
          </ul>
        </div>

        <div>
          <p className="mono-label text-muted-dim">Contact</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                href={`tel:${siteConfig.phone}`}
                className="text-paper hover:text-gold transition-colors"
              >
                {siteConfig.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-paper hover:text-gold transition-colors break-all"
              >
                {siteConfig.email}
              </a>
            </li>
            <li className="text-muted">
              {siteConfig.address.locality}, {siteConfig.address.region}, India
            </li>
          </ul>
        </div>
      </Container>

      <Container className="flex flex-col gap-4 border-t border-line py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-dim">
          © {year} {siteConfig.brand}. All rights reserved.
        </p>
        <div className="flex gap-6 text-xs text-muted-dim">
          <Link href="/privacy-policy" className="hover:text-gold transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms-of-service" className="hover:text-gold transition-colors">
            Terms of Service
          </Link>
        </div>
      </Container>
    </footer>
  );
}
