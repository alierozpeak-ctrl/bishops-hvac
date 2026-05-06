import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Instagram } from "lucide-react";
import logo from "@/assets/bishops-logo.png";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-navy text-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <img src={logo} alt="Bishop's logo" className="h-12 w-12 rounded-lg" />
              <div>
                <div className="text-base font-bold">BISHOP'S</div>
                <div className="text-[11px] tracking-widest text-cream/70">HEATING & COOLING</div>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm text-cream/75 leading-relaxed">
              Licensed & certified HVAC professionals serving Greensboro and surrounding South Carolina communities. All your heating and cooling needs — one call away.
            </p>
            <a
              href="https://instagram.com/bishop.hvac"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm hover:bg-white/15 transition"
            >
              <Instagram className="h-4 w-4" /> @bishop.hvac
            </a>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wide text-cream">Company</h4>
            <ul className="mt-4 space-y-2 text-sm text-cream/75">
              <li><Link to="/" className="hover:text-cream">Home</Link></li>
              <li><Link to="/services" className="hover:text-cream">Services</Link></li>
              <li><Link to="/about" className="hover:text-cream">About</Link></li>
              <li><Link to="/contact" className="hover:text-cream">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wide text-cream">Get in touch</h4>
            <ul className="mt-4 space-y-3 text-sm text-cream/75">
              <li className="flex items-start gap-2"><Phone className="h-4 w-4 mt-0.5" /> (336) 555-1234</li>
              <li className="flex items-start gap-2"><Mail className="h-4 w-4 mt-0.5" /> hello@bishopshvac.com</li>
              <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5" /> Greensboro, South Carolina</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-cream/60">
          <p>© {new Date().getFullYear()} Bishop's Heating & Cooling. All rights reserved.</p>
          <p>Licensed & Certified HVAC Technicians</p>
        </div>
      </div>
    </footer>
  );
}
