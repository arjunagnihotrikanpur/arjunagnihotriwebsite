"use client";

import { usePathname } from "next/navigation";

// Hides its children on certain paths (e.g. Google Ads landing pages under
// /lp, which use their own distraction-free header, and the admin tool).
export function ChromeGate({
  hideOn,
  children,
}: {
  hideOn: string[];
  children: React.ReactNode;
}) {
  const pathname = usePathname() ?? "";
  const hidden = hideOn.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  if (hidden) return null;
  return <>{children}</>;
}
