"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Phone, Send } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { siteConfig } from "@/lib/site-config";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";

// Sticky Call / WhatsApp / Quote bar on phones (most Indian visitors are on
// mobile). Hidden in the admin tool and on the full enquiry page.
export function MobileActionBar() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin") || pathname === "/inquiry") return null;

  const isLanding = pathname?.startsWith("/lp");

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-line bg-surface sm:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a
        href={`tel:${siteConfig.phone}`}
        onClick={() => trackPhoneClick("mobile-bar")}
        className="flex flex-col items-center justify-center gap-1 py-2.5 text-paper"
      >
        <Phone className="size-5" strokeWidth={2} />
        <span className="text-[11px] font-bold">Call Now</span>
      </a>
      <a
        href={`https://wa.me/${siteConfig.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick("mobile-bar")}
        className="flex flex-col items-center justify-center gap-1 border-x border-line py-2.5 text-paper"
      >
        <WhatsAppIcon className="size-5 text-[#128C4A]" />
        <span className="text-[11px] font-bold">WhatsApp</span>
      </a>
      <Link
        href={isLanding ? "#quote" : "/inquiry"}
        className="flex flex-col items-center justify-center gap-1 bg-gold py-2.5 text-on-gold"
      >
        <Send className="size-5" strokeWidth={2} />
        <span className="text-[11px] font-bold">Free Quote</span>
      </Link>
    </div>
  );
}
