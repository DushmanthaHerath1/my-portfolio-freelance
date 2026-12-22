import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { SITE, NAV_LINKS } from "../../data/site";
import { cn } from "../../utils/cn";
import { Button, Container } from "../ui";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-30 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
      <Container className="py-gutter-md flex items-center justify-between gap-gutter-lg">
        {/* Brand */}
        <Link
          to="/#top"
          onClick={closeMenu}
          className="inline-flex items-center gap-gutter-sm font-headline text-title-lg text-light-on-surface min-w-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <img
            src={SITE.logo}
            alt={`${SITE.name} logo`}
            className="w-8 h-8 shrink-0 object-contain"
          />
          <span className="truncate tracking-tight">{SITE.name}</span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-gutter-xl"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.matchPrefix && pathname.startsWith(item.matchPrefix);

            return (
              <Link
                key={item.label}
                to={item.to}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "font-label text-label-lg transition-colors duration-state-change ease-state-change rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary",
                  isActive
                    ? "text-light-primary"
                    : "text-light-on-surface-variant hover:text-light-primary",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <Button
            variant="primary"
            size="sm"
            to="/#contact"
            onClick={closeMenu}
          >
            Get in touch
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-light-outline-variant bg-light-surface"
        >
          <Container className="py-gutter-md flex flex-col gap-gutter-sm">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.matchPrefix && pathname.startsWith(item.matchPrefix);

              return (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={closeMenu}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "py-gutter-sm font-label text-label-lg transition-colors duration-state-change ease-state-change",
                    isActive
                      ? "text-light-primary"
                      : "text-light-on-surface-variant hover:text-light-primary",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </Container>
        </nav>
      )}
    </header>
  );
}
