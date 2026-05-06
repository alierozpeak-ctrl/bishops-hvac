import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock, Instagram } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Bishop's Heating & Cooling" },
      { name: "description", content: "Request a free HVAC quote or schedule service. 24/7 in Greensboro, SC." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sending, setSending] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("Request received! We'll call you back shortly.");
      (e.target as HTMLFormElement).reset();
    }, 700);
  };

  return (
    <SiteLayout>
      <section className="bg-gradient-hero text-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <span className="text-xs font-semibold tracking-widest text-crown uppercase">Contact</span>
          <h1 className="mt-3 text-4xl md:text-6xl font-bold">Let's get you comfortable.</h1>
          <p className="mt-4 max-w-xl text-cream/80 text-lg">Call now or send a request — we respond fast, day or night.</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-8">
          <Card className="lg:col-span-3 p-6 md:p-8 rounded-2xl shadow-soft">
            <h2 className="text-2xl font-bold">Request a quote</h2>
            <p className="text-sm text-muted-foreground mt-1">Tell us a bit and we'll be in touch within the hour.</p>
            <form onSubmit={onSubmit} className="mt-6 grid gap-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full name</Label>
                  <Input id="name" required className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" type="tel" required className="mt-1.5" />
                </div>
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="msg">How can we help?</Label>
                <Textarea id="msg" rows={5} required className="mt-1.5" placeholder="Describe the issue or service you need..." />
              </div>
              <Button type="submit" size="lg" disabled={sending} className="rounded-full bg-flame hover:bg-flame/90 text-white shadow-glow-flame">
                {sending ? "Sending..." : "Send request"}
              </Button>
            </form>
          </Card>

          <div className="lg:col-span-2 space-y-4">
            <Card className="p-6 rounded-2xl shadow-soft">
              <h3 className="font-semibold">Reach us directly</h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-flame" /><a href="tel:+13365551234" className="hover:underline">(336) 555-1234</a></li>
                <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-flame" /><a href="mailto:hello@bishopshvac.com" className="hover:underline">hello@bishopshvac.com</a></li>
                <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-flame" /> Greensboro, South Carolina</li>
                <li className="flex items-center gap-3"><Clock className="h-4 w-4 text-flame" /> 24/7 emergency service</li>
                <li className="flex items-center gap-3"><Instagram className="h-4 w-4 text-flame" /><a href="https://instagram.com/bishop.hvac" target="_blank" rel="noreferrer" className="hover:underline">@bishop.hvac</a></li>
              </ul>
            </Card>
            <Card className="p-6 rounded-2xl bg-gradient-hero text-cream shadow-elevated">
              <h3 className="font-semibold">Need help right now?</h3>
              <p className="text-sm text-cream/80 mt-1">Skip the form — call our line and a tech will pick up.</p>
              <Button asChild size="lg" className="mt-4 w-full rounded-full bg-flame hover:bg-flame/90 text-white shadow-glow-flame">
                <a href="tel:+13365551234"><Phone className="mr-2 h-5 w-5" /> Call (336) 555-1234</a>
              </Button>
            </Card>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
