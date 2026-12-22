"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { ContactLinks } from "@/components/ui/ContactLinks";

type NavLink = { label: string; href: string };
type Group = { label: string; links: NavLink[] };

export function MobileMenu({
  services,
  industries,
  locations,
  main,
}: {
  services: Group[];
  industries: NavLink[];
  locations: NavLink[];
  main: NavLink[];
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Close the menu after navigating to another page.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <div className="flex items-center gap-1">
        <ThemeToggle />
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          className="p-2 text-paper"
        >
          <Menu className="size-6" />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-ink" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <span className="font-display text-lg font-bold text-paper">Menu</span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="p-2 text-paper">
              <X className="size-6" />
            </button>
          </div>

          <div className="space-y-1 px-5 py-4 pb-32">
            <Link href="/inquiry" className="mb-4 block rounded-full bg-gold px-6 py-3.5 text-center font-semibold text-on-gold">
              Get a Free Quote
            </Link>

            <Accordion title="Services">
              {services.map((g) => (
                <div key={g.label} className="mb-3">
                  <p className="mono-label mb-1 text-muted-dim">{g.label}</p>
                  {g.links.map((l) => (
                    <Link key={l.href} href={l.href} className="block py-2 text-paper">
                      {l.label}
                    </Link>
                  ))}
                </div>
              ))}
            </Accordion>
            <Accordion title="Industries">
              {industries.map((l) => (
                <Link key={l.href} href={l.href} className="block py-2 text-paper">
                  {l.label}
                </Link>
              ))}
            </Accordion>
            <Accordion title="Kanpur & Delhi">
              {locations.map((l) => (
                <Link key={l.href} href={l.href} className="block py-2 text-paper">
                  {l.label}
                </Link>
              ))}
            </Accordion>

            {main.map((l) => (
              <Link key={l.href} href={l.href} className="block border-b border-line py-4 font-semibold text-paper">
                {l.label}
              </Link>
            ))}

            <ContactLinks place="mobile-menu" className="pt-6" />
          </div>
        </div>
      )}
    </div>
  );
}

function Accordion({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="faq group border-b border-line">
      <summary className="flex items-center justify-between py-4 font-semibold text-paper">
        {title}
        <ChevronDown className="size-5 text-gold transition-transform group-open:rotate-180" />
      </summary>
      <div className="pb-3 pl-2">{children}</div>
    </details>
  );
}
