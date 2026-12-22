"use client";

import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { siteConfig } from "@/lib/site-config";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";
import { cn } from "@/lib/utils";

// Call + WhatsApp links that also report clicks to Google Tag Manager,
// so you can count them as Google Ads conversions.
export function ContactLinks({
  place = "page",
  className,
  message = "Hello Arjun, I want to talk about a website / app project.",
}: {
  place?: string;
  className?: string;
  message?: string;
}) {
  const wa = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
  return (
    <div className={cn("flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold", className)}>
      <a
        href={`tel:${siteConfig.phone}`}
        onClick={() => trackPhoneClick(place)}
        className="inline-flex items-center gap-2 text-paper hover:text-gold transition-colors"
      >
        <Phone className="size-4 text-gold" aria-hidden="true" />
        {siteConfig.phoneDisplay}
      </a>
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick(place)}
        className="inline-flex items-center gap-2 text-paper hover:text-gold transition-colors"
      >
        <WhatsAppIcon className="size-4 text-[#128C4A]" />
        WhatsApp us
      </a>
    </div>
  );
}
