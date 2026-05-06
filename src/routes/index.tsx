import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Phone, Snowflake, Flame, Wrench, Shield, Clock, Star, CheckCircle2,
  ArrowRight, ThermometerSun, Wind, Award,
} from "lucide-react";
import logo from "@/assets/bishops-logo.png";
import hero from "@/assets/hero-tech.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bishop's Heating & Cooling | Greensboro HVAC Experts" },
      { name: "description", content: "Licensed & certified HVAC technicians in Greensboro, SC. 24/7 heating, cooling, repair & installation. One call away." },
      { property: "og:title", content: "Bishop's Heating & Cooling" },
      { property: "og:description", content: "All your heating and cooling needs — one call away." },
    ],
  }),
  component: HomePage,
});

const services = [
  { icon: Snowflake, title: "AC Installation", desc: "High-efficiency cooling systems sized perfectly for your home." },
  { icon: Flame, title: "Heating Repair", desc: "Fast diagnosis and lasting fixes for furnaces and heat pumps." },
  { icon: Wrench, title: "Maintenance Plans", desc: "Seasonal tune-ups that keep your system running like new." },
  { icon: Wind, title: "Indoor Air Quality", desc: "Filtration, humidity, and ventilation upgrades that make you breathe easier." },
  { icon: ThermometerSun, title: "Thermostat Upgrades", desc: "Smart thermostats installed and configured the same day." },
  { icon: Shield, title: "Emergency Service", desc: "24/7 response when your comfort can't wait." },
];

const stats = [
  { num: "24/7", label: "Emergency response" },
  { num: "500+", label: "Happy homeowners" },
  { num: "5★", label: "Average rating" },
  { num: "100%", label: "Licensed & certified" },
];

function HomePage() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-20 md:pt-20 md:pb-28">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-cream">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur px-3 py-1.5 text-xs font-medium border border-white/15">
                <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                Available 24/7 in Greensboro, SC
              </div>
              <h1 className="mt-5 text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.05]">
                Comfort that's <span className="text-gradient-ff">always on.</span>
              </h1>
              <p className="mt-5 text-base sm:text-lg text-cream/80 max-w-xl leading-relaxed">
                Licensed & certified HVAC technicians delivering reliable heating, cooling, and indoor air quality service — all your needs, one call away.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Button asChild size="lg" className="rounded-full bg-flame hover:bg-flame/90 text-white shadow-glow-flame h-12 px-6 text-base">
                  <a href="tel:+13365551234"><Phone className="mr-2 h-5 w-5" /> Call (336) 555-1234</a>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full h-12 px-6 text-base bg-white/5 border-white/25 text-cream hover:bg-white/10 hover:text-cream">
                  <Link to="/contact">Request a quote <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-cream/75">
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-green-400" /> Free estimates</span>
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-green-400" /> Upfront pricing</span>
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-green-400" /> Same-day service</span>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-6 bg-gradient-flame-frost opacity-20 blur-3xl rounded-full" />
              <div className="relative rounded-3xl overflow-hidden shadow-elevated border border-white/10">
                <img src={hero} alt="Bishop's HVAC technician installing equipment" className="w-full h-[420px] sm:h-[520px] object-cover" loading="eager" />
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-background/90 backdrop-blur-md p-4 flex items-center gap-3 shadow-soft">
                  <img src={logo} alt="Logo" className="h-12 w-12 rounded-lg" />
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-foreground">Trusted by 500+ homeowners</div>
                    <div className="flex items-center gap-1 text-crown text-xs mt-0.5">
                      {[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
                      <span className="text-muted-foreground ml-1">5.0 average rating</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-border bg-background">
        <div className="mx-auto max-w-7xl grid grid-cols-2 md:grid-cols-4 gap-px bg-border">
          {stats.map((s) => (
            <div key={s.label} className="bg-background px-6 py-8 text-center">
              <div className="text-3xl md:text-4xl font-bold text-navy">{s.num}</div>
              <div className="mt-1 text-xs md:text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-widest text-flame uppercase">Services</span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold">Built for every season.</h2>
            <p className="mt-4 text-muted-foreground text-lg">From emergency repairs to brand-new installs, we keep your home perfectly comfortable year-round.</p>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s) => (
              <Card key={s.title} className="group p-6 rounded-2xl border-border bg-card hover:shadow-elevated hover:-translate-y-1 transition-all duration-300">
                <div className="h-12 w-12 rounded-xl bg-gradient-flame-frost flex items-center justify-center text-white shadow-soft">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </Card>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild size="lg" variant="outline" className="rounded-full">
              <Link to="/services">View all services <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-20 md:py-28 bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-14 items-center">
          <div>
            <span className="text-xs font-semibold tracking-widest text-flame uppercase">Why Bishop's</span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold">The crown of comfort in the Carolinas.</h2>
            <p className="mt-4 text-muted-foreground text-lg">We treat every home like our own — because trust is earned one tune-up, one repair, one season at a time.</p>
            <ul className="mt-8 space-y-4">
              {[
                { icon: Award, t: "Licensed & certified", d: "Every technician is fully credentialed and background-checked." },
                { icon: Clock, t: "On-time, every time", d: "We respect your schedule with precise arrival windows." },
                { icon: Shield, t: "Workmanship guarantee", d: "If it's not right, we make it right — no excuses." },
              ].map((f) => (
                <li key={f.t} className="flex gap-4">
                  <div className="h-10 w-10 shrink-0 rounded-full bg-navy text-cream flex items-center justify-center">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold">{f.t}</div>
                    <div className="text-sm text-muted-foreground">{f.d}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Card className="p-6 rounded-2xl shadow-soft">
              <Snowflake className="h-7 w-7 text-frost" />
              <div className="mt-4 text-2xl font-bold">Cool</div>
              <p className="text-sm text-muted-foreground mt-1">Stay crisp through Carolina summers.</p>
            </Card>
            <Card className="p-6 rounded-2xl shadow-soft mt-8">
              <Flame className="h-7 w-7 text-flame" />
              <div className="mt-4 text-2xl font-bold">Warm</div>
              <p className="text-sm text-muted-foreground mt-1">Cozy heat when temps drop.</p>
            </Card>
            <Card className="p-6 rounded-2xl shadow-soft -mt-4">
              <Wind className="h-7 w-7 text-navy" />
              <div className="mt-4 text-2xl font-bold">Clean</div>
              <p className="text-sm text-muted-foreground mt-1">Healthier indoor air, every breath.</p>
            </Card>
            <Card className="p-6 rounded-2xl shadow-soft mt-4">
              <Shield className="h-7 w-7 text-crown" />
              <div className="mt-4 text-2xl font-bold">Safe</div>
              <p className="text-sm text-muted-foreground mt-1">Pro install, peace of mind included.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold tracking-widest text-flame uppercase">Reviews</span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold">Loved by neighbors.</h2>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-5">
            {[
              { n: "Marcus T.", r: "AC died on the hottest day of July. Bishop's had us cold again before dinner. Real pros.", c: "Greensboro, SC" },
              { n: "Aaliyah R.", r: "Honest pricing, clean work, friendly crew. Switched our whole family over to them.", c: "High Point, SC" },
              { n: "James K.", r: "New furnace install was flawless. They walked me through everything and beat two other quotes.", c: "Winston-Salem, SC" },
            ].map((t) => (
              <Card key={t.n} className="p-6 rounded-2xl shadow-soft border-border">
                <div className="flex items-center gap-1 text-crown">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="mt-4 text-foreground/90 leading-relaxed">"{t.r}"</p>
                <div className="mt-5 pt-4 border-t border-border">
                  <div className="font-semibold text-sm">{t.n}</div>
                  <div className="text-xs text-muted-foreground">{t.c}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-hero p-10 md:p-16 text-cream shadow-elevated">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-flame/30 blur-3xl" />
            <div className="absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-frost/30 blur-3xl" />
            <div className="relative grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl md:text-5xl font-bold leading-tight">Ready when you are.</h2>
                <p className="mt-4 text-cream/80 text-lg max-w-md">Tell us what's going on — we'll diagnose, quote, and get to work fast.</p>
              </div>
              <div className="flex flex-col sm:flex-row md:justify-end gap-3">
                <Button asChild size="lg" className="rounded-full bg-flame hover:bg-flame/90 text-white shadow-glow-flame h-12 px-6">
                  <a href="tel:+13365551234"><Phone className="mr-2 h-5 w-5" /> Call now</a>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full h-12 px-6 bg-white/5 border-white/25 text-cream hover:bg-white/10 hover:text-cream">
                  <Link to="/contact">Request a quote</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
