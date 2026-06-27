"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { siteConfig, services } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Portfolio", href: "/portfolio" },
  { label: "Locations", href: "/locations" },
  { label: "Blog", href: "/blog" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  // Lock body scroll while mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeDrawer = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/90 backdrop-blur-md">
      <Container className="flex h-20 items-center justify-between">
        <Link
          href="/"
          className="font-display text-lg sm:text-xl font-bold tracking-wide text-paper hover:text-gold transition-colors"
        >
          {siteConfig.brand}
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link
              href="/services"
              className="mono-label flex items-center gap-1.5 text-paper hover:text-gold transition-colors"
            >
              Services
              <ChevronDown className="size-3.5" aria-hidden="true" />
            </Link>
            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-1/2 top-full -translate-x-1/2 pt-3 w-72"
                >
                  <div className="border border-line bg-surface p-2 shadow-2xl shadow-black/40">
                    {services.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="block px-4 py-3 text-sm text-paper hover:bg-surface-alt hover:text-gold transition-colors"
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="mono-label text-paper hover:text-gold transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/inquiry"
            className="mono-label inline-flex items-center bg-gold px-6 py-3 text-ink hover:bg-gold-bright transition-colors"
          >
            Start Project
          </Link>
        </div>

        {/* Mobile toggle */}
        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="p-2 text-paper hover:text-gold transition-colors"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </Container>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden border-b border-line bg-ink"
          >
            <Container className="flex flex-col py-6 gap-1">
              <p className="mono-label text-muted px-1 pb-2">Services</p>
              {services.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  onClick={closeDrawer}
                  className="px-1 py-3 text-paper hover:text-gold transition-colors border-b border-line/60"
                >
                  {service.name}
                </Link>
              ))}
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeDrawer}
                  className={cn(
                    "px-1 py-3 text-paper hover:text-gold transition-colors border-b border-line/60",
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/inquiry"
                onClick={closeDrawer}
                className="mono-label mt-4 inline-flex items-center justify-center bg-gold px-6 py-4 text-ink"
              >
                Start Project
              </Link>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
