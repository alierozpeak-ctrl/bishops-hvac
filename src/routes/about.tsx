import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { Card } from "@/components/ui/card";
import { Award, Heart, MapPin, Instagram } from "lucide-react";
import logo from "@/assets/bishops-logo.png";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | Bishop's Heating & Cooling" },
      { name: "description", content: "Family-rooted, licensed HVAC business serving Greensboro, SC. Meet the team behind Bishop's." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <section className="bg-gradient-hero text-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-xs font-semibold tracking-widest text-crown uppercase">About</span>
            <h1 className="mt-3 text-4xl md:text-6xl font-bold">Comfort with character.</h1>
            <p className="mt-5 text-cream/80 text-lg leading-relaxed">
              Bishop's Heating & Cooling is a Greensboro-rooted HVAC company built on craftsmanship, honesty, and the belief that great service should feel personal.
            </p>
          </div>
          <div className="flex justify-center md:justify-end">
            <div className="relative">
              <div className="absolute -inset-6 bg-gradient-flame-frost opacity-25 blur-3xl rounded-full" />
              <img src={logo} alt="Bishop's logo" className="relative h-64 w-64 md:h-80 md:w-80 rounded-3xl object-cover shadow-elevated bg-cream" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { i: Award, t: "Licensed & certified", d: "Fully credentialed technicians who train continuously." },
              { i: Heart, t: "Customer-first", d: "We treat your home like family — clean, careful, on time." },
              { i: MapPin, t: "Local to Greensboro", d: "Proudly serving the Carolinas, neighborhood by neighborhood." },
            ].map((b) => (
              <Card key={b.t} className="p-6 rounded-2xl shadow-soft">
                <b.i className="h-7 w-7 text-flame" />
                <h3 className="mt-4 font-semibold text-lg">{b.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{b.d}</p>
              </Card>
            ))}
          </div>

          <div className="mt-16 rounded-3xl border border-border bg-card p-8 md:p-12 shadow-soft">
            <h2 className="text-2xl md:text-3xl font-bold">Meet the CEO</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl">
              Founded and led by <span className="font-semibold text-foreground">@vq.slimeball</span> — an entrepreneur and certified HVAC technician dedicated to bringing premium, honest service to every home in the Carolinas.
            </p>
            <a
              href="https://instagram.com/bishop.hvac"
              target="_blank" rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy text-cream px-4 py-2 text-sm hover:bg-navy/90 transition"
            >
              <Instagram className="h-4 w-4" /> Follow @bishop.hvac
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
