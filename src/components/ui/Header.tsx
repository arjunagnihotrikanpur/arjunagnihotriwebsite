import Link from "next/link";
import { ChevronDown, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { siteConfig } from "@/lib/site-config";
import { serviceMenu, industryMenu, locationMenu, mainLinks } from "@/lib/nav";

// Server component. Dropdowns open on hover or keyboard focus using CSS only,
// so the header adds almost no JavaScript.
export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/90 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-[70] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-on-gold"
      >
        Skip to content
      </a>
      <Container className="flex h-[68px] items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${siteConfig.displayName} home`}>
          <span className="relative flex size-9 items-center justify-center rounded-full bg-gold font-display text-lg font-bold text-on-gold">
            A
            <span className="absolute -right-0.5 -top-0.5 size-2.5 rotate-45 bg-marigold ring-2 ring-ink" aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-[1.05rem] font-bold text-paper">{siteConfig.displayName}</span>
            <span className="hidden whitespace-nowrap text-[0.7rem] font-semibold text-muted sm:block">Web &amp; App Developer · Kanpur</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          <Dropdown label="Services" href="/services" wide>
            <div className="grid grid-cols-3 gap-x-8 gap-y-5">
              {serviceMenu.map((group) => (
                <div key={group.label}>
                  <p className="mono-label mb-2 text-gold">{group.label}</p>
                  <ul className="space-y-1.5">
                    {group.links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className="text-sm text-paper hover:text-gold">
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Dropdown>
          <Dropdown label="Industries" href="/industries" wide>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2">
              {industryMenu.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-paper hover:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Dropdown>
          <Dropdown label="Cities" href="/locations">
            <ul className="space-y-2">
              {locationMenu.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-paper hover:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Dropdown>
          {mainLinks.map((l) => (
            <Link key={l.href} href={l.href} className="whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold text-paper transition-colors hover:text-gold">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={`tel:${siteConfig.phone}`} className="hidden items-center gap-2 whitespace-nowrap text-sm font-semibold text-paper hover:text-gold 2xl:flex">
            <Phone className="size-4 text-gold" aria-hidden="true" />
            {siteConfig.phoneDisplay}
          </a>
          <ThemeToggle />
          <Link
            href="/inquiry"
            className="whitespace-nowrap rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-on-gold transition-colors hover:bg-gold-bright"
          >
            Free Quote
          </Link>
        </div>

        <MobileMenu services={serviceMenu} industries={industryMenu} locations={locationMenu} main={mainLinks} />
      </Container>
    </header>
  );
}

function Dropdown({
  label,
  href,
  wide,
  children,
}: {
  label: string;
  href: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="group relative">
      <Link
        href={href}
        className="flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold text-paper transition-colors hover:text-gold"
      >
        {label}
        <ChevronDown className="size-3.5 text-muted transition-transform group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden="true" />
      </Link>
      <div
        className={`invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 ${
          wide ? "w-[640px]" : "w-[300px]"
        }`}
      >
        <div className="rounded-2xl border border-line bg-surface p-6 shadow-xl">{children}</div>
      </div>
    </div>
  );
}
