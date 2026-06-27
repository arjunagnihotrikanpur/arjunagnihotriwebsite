"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Phone, Send } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { siteConfig } from "@/lib/site-config";

export function MobileActionBar() {
  const pathname = usePathname();

  // Hidden in the admin tool, and on the inquiry page itself — that page
  // already has a quick-contact form, the full form, and direct contact
  // details visible without scrolling, so a "Get Quote" button pointing
  // back at the same page is just noise there.
  if (pathname?.startsWith("/admin") || pathname === "/inquiry") return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-line bg-ink-soft sm:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a
        href={`tel:${siteConfig.phone}`}
        className="flex flex-col items-center justify-center gap-1 py-2.5 text-paper"
      >
        <Phone className="size-5" strokeWidth={2} />
        <span className="mono-label text-[10px]">Call</span>
      </a>
      <a
        href={`https://wa.me/${siteConfig.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center gap-1 border-x border-line py-2.5 text-paper"
      >
        <WhatsAppIcon className="size-5" />
        <span className="mono-label text-[10px]">WhatsApp</span>
      </a>
      <Link
        href="/inquiry"
        className="flex flex-col items-center justify-center gap-1 bg-gold py-2.5 text-ink"
      >
        <Send className="size-5" strokeWidth={2} />
        <span className="mono-label text-[10px]">Get Quote</span>
      </Link>
    </div>
  );
}
