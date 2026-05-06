import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import logo from "@/assets/bishops-logo.png";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 border-b ${
          scrolled || open
            ? "bg-background/90 backdrop-blur-xl border-border/60 shadow-soft"
            : "bg-navy/80 backdrop-blur-md border-white/10"
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
            <img src={logo} alt="Bishop's Heating & Cooling" className="h-10 w-10 rounded-lg object-cover" />
            <div className="hidden sm:block leading-tight">
              <div className="text-sm font-bold text-navy">BISHOP'S</div>
              <div className="text-[10px] tracking-widest text-muted-foreground">HEATING & COOLING</div>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="px-4 py-2 rounded-full text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-secondary transition-colors"
                activeProps={{ className: "px-4 py-2 rounded-full text-sm font-semibold text-foreground bg-secondary" }}
                activeOptions={{ exact: true }}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2">
            <Button asChild size="sm" className="rounded-full bg-flame hover:bg-flame/90 text-white shadow-glow-flame">
              <a href="tel:+13365551234"><Phone className="mr-1.5 h-4 w-4" />Call now</a>
            </Button>
          </div>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-foreground"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </header>

      {/* Mobile drawer — sits below the navbar so it never overlaps */}
      <div
        className={`fixed inset-x-0 top-16 bottom-0 z-40 md:hidden transition-all duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 bg-background/95 backdrop-blur-xl" onClick={() => setOpen(false)} />
        <div className="relative flex h-full flex-col px-6 pt-6 pb-8 overflow-y-auto">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="px-4 py-3.5 rounded-xl text-lg font-medium text-foreground/85 hover:bg-secondary"
                activeProps={{ className: "px-4 py-3.5 rounded-xl text-lg font-semibold text-foreground bg-secondary" }}
                activeOptions={{ exact: true }}
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="mt-auto pt-6">
            <Button asChild size="lg" className="w-full rounded-full bg-flame hover:bg-flame/90 text-white shadow-glow-flame">
              <a href="tel:+13365551234"><Phone className="mr-2 h-5 w-5" />Call (336) 555-1234</a>
            </Button>
            <p className="mt-3 text-center text-xs text-muted-foreground">Available 24/7 · Greensboro, SC</p>
          </div>
        </div>
      </div>

      {/* Spacer so content never hides under fixed nav */}
      <div aria-hidden className="h-16" />
    </>
  );
}
