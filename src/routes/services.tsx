import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Snowflake, Flame, Wrench, Wind, ThermometerSun, Shield, Phone, Check } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "HVAC Services | Bishop's Heating & Cooling" },
      { name: "description", content: "AC, heating, maintenance, indoor air quality and emergency HVAC services in Greensboro, SC." },
    ],
  }),
  component: ServicesPage,
});

const services = [
  { icon: Snowflake, title: "Air Conditioning", points: ["New installs & replacements", "Diagnostic repairs", "Refrigerant & coils"] },
  { icon: Flame, title: "Heating Systems", points: ["Furnace repair & install", "Heat pump service", "Pilot & ignition fixes"] },
  { icon: Wrench, title: "Maintenance Plans", points: ["Spring & fall tune-ups", "Priority scheduling", "Discounted parts"] },
  { icon: Wind, title: "Indoor Air Quality", points: ["HEPA & MERV filtration", "Humidifiers / dehumidifiers", "Duct cleaning"] },
  { icon: ThermometerSun, title: "Smart Thermostats", points: ["Nest, Ecobee, Honeywell", "Wi-Fi setup & app config", "Zoning systems"] },
  { icon: Shield, title: "24/7 Emergency", points: ["Same-day response", "Nights, weekends, holidays", "No surprise pricing"] },
];

function ServicesPage() {
  return (
    <SiteLayout>
      <section className="bg-gradient-hero text-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <span className="text-xs font-semibold tracking-widest text-crown uppercase">Services</span>
          <h1 className="mt-3 text-4xl md:text-6xl font-bold">Everything HVAC, done right.</h1>
          <p className="mt-4 max-w-xl text-cream/80 text-lg">A full menu of comfort solutions — repair, install, maintain, and upgrade.</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <Card key={s.title} className="p-6 rounded-2xl shadow-soft border-border">
              <div className="h-12 w-12 rounded-xl bg-gradient-flame-frost text-white flex items-center justify-center">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
              <ul className="mt-4 space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-foreground/80">
                    <Check className="h-4 w-4 mt-0.5 text-flame shrink-0" /> {p}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16">
          <div className="rounded-3xl bg-secondary/60 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">Not sure what you need?</h2>
              <p className="mt-2 text-muted-foreground">Free estimate. No obligation. Honest answers.</p>
            </div>
            <div className="flex gap-3">
              <Button asChild size="lg" className="rounded-full bg-flame hover:bg-flame/90 text-white">
                <a href="tel:+13365551234"><Phone className="mr-2 h-5 w-5" /> Call us</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full">
                <Link to="/contact">Get a quote</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
