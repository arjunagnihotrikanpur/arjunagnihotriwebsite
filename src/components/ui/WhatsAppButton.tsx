"use client";

import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { siteConfig } from "@/lib/site-config";
import { trackWhatsAppClick } from "@/lib/analytics";

export function WhatsAppButton() {
  const pathname = usePathname();

  // Floating contact widgets don't belong in the internal admin tool.
  if (pathname?.startsWith("/admin")) return null;

  return (
    <a
      href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Hello Arjun, I want to talk about a website / app project.")}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick("floating-button")}
      aria-label={`Message ${siteConfig.displayName} on WhatsApp`}
      className="fixed bottom-7 right-7 z-40 hidden size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 transition-transform hover:scale-105 sm:flex"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
