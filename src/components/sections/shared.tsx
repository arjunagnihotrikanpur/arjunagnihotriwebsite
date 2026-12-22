import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { QuickContactForm } from "@/components/sections/QuickContactForm";
import { ContactLinks } from "@/components/ui/ContactLinks";
import { priceList, formatINR } from "@/content/pricing";
import { siteConfig } from "@/lib/site-config";

export function SectionHeading({
  eyebrow,
  title,
  body,
  center,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "mx-auto text-center" : ""}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2
        className={`text-balance mt-3 font-display text-[1.75rem] font-bold leading-tight text-paper sm:text-4xl ${
          center ? "mx-auto max-w-2xl" : "max-w-2xl"
        }`}
      >
        {title}
      </h2>
      {body && (
        <p className={`mt-4 max-w-2xl text-base leading-relaxed text-muted ${center ? "mx-auto" : ""}`}>{body}</p>
      )}
    </Reveal>
  );
}

export function FeatureGrid({
  items,
  cols = 2,
}: {
  items: { title: string; body: string }[];
  cols?: 2 | 3;
}) {
  return (
    <div className={`grid grid-cols-1 gap-5 ${cols === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"}`}>
      {items.map((item, i) => (
        <Reveal key={item.title} delay={Math.min(i * 0.05, 0.25)}>
          <div className="card h-full p-6">
            <span className="mb-3 block size-2.5 rotate-45 bg-marigold" aria-hidden="true" />
            <h3 className="font-display text-xl font-bold text-paper">{item.title}</h3>
            <p className="mt-2 text-[0.97rem] leading-relaxed text-muted">{item.body}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[0.97rem] leading-relaxed text-paper">
          <Check className="mt-1 size-4 shrink-0 text-data-blue" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

// Four honest trust points. No made-up numbers.
export function TrustBar() {
  const items = [
    { big: siteConfig.stats.websitesBuilt, small: "websites built for real businesses" },
    { big: "Fixed price", small: "you know the cost before we start" },
    { big: "Direct talk", small: "with the developer, not a sales team" },
    { big: "हिंदी / English", small: "talk in the language you like" },
  ];
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
      {items.map((it) => (
        <div key={it.big} className="bg-surface px-5 py-5">
          <p className="hindi-safe font-display text-xl font-bold text-gold sm:text-2xl">{it.big}</p>
          <p className="mt-1 text-sm leading-snug text-muted">{it.small}</p>
        </div>
      ))}
    </div>
  );
}

export function RelatedLinks({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string; note?: string }[];
}) {
  if (links.length === 0) return null;
  return (
    <div>
      <p className="mono-label text-muted">{title}</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="card group flex items-start justify-between gap-3 p-4">
            <span>
              <span className="block text-[0.97rem] font-semibold text-paper">{l.label}</span>
              {l.note && <span className="mt-0.5 block text-sm text-muted">{l.note}</span>}
            </span>
            <ArrowUpRight className="mt-1 size-4 shrink-0 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </div>
  );
}

// Compact price rows: pass the price keys to show.
export function PriceRows({ keys }: { keys: string[] }) {
  const rows = keys.map((k) => priceList.find((p) => p.key === k)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
      {rows.map((p) => (
        <div key={p.key} className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-paper">{p.name}</p>
            <p className="text-sm text-muted">{p.time}</p>
          </div>
          <p className="font-display text-lg font-bold text-gold">
            {formatINR(p.from)} – {formatINR(p.to)}
            {p.unit === "per month" ? " / month" : p.unit === "per year" ? " / year" : ""}
          </p>
        </div>
      ))}
    </div>
  );
}

const steps = [
  { title: "Free call", body: "We talk for 20 to 30 minutes about your business and what you need. No cost." },
  { title: "Fixed quote", body: "You get a written price, list of pages or features, and a delivery date." },
  { title: "Design & build", body: "I send you working previews every week. You say what to change." },
  { title: "Launch & support", body: "Your site goes live. I train you and fix any issue after launch." },
];

export function ProcessSteps() {
  return (
    <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <Reveal key={s.title} delay={i * 0.06}>
          <li className="card h-full list-none p-6">
            <span className="flex size-9 items-center justify-center rounded-full bg-gold font-display text-base font-bold text-on-gold">
              {i + 1}
            </span>
            <h3 className="mt-4 font-display text-xl font-bold text-paper">{s.title}</h3>
            <p className="mt-2 text-[0.97rem] leading-relaxed text-muted">{s.body}</p>
          </li>
        </Reveal>
      ))}
    </ol>
  );
}

// Side panel with the quick form — used next to long pages.
export function LeadPanel({ place, title = "Get a free quote" }: { place: string; title?: string }) {
  return (
    <aside id="quote" className="rounded-3xl border border-line bg-surface p-6 shadow-sm lg:sticky lg:top-24">
      <p className="font-display text-xl font-bold text-paper">{title}</p>
      <p className="mb-4 mt-1 text-sm text-muted">Leave your number. I will call you back with a fixed price.</p>
      <QuickContactForm place={place} />
      <div className="mt-5 border-t border-line pt-4">
        <ContactLinks place={`${place}-panel`} />
      </div>
    </aside>
  );
}

// Two-column wrapper: content on the left, sticky lead panel on the right.
export function WithLeadPanel({
  place,
  children,
}: {
  place: string;
  children: React.ReactNode;
}) {
  return (
    <Container className="grid gap-10 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="min-w-0 space-y-14">{children}</div>
      <div>
        <LeadPanel place={place} />
      </div>
    </Container>
  );
}
