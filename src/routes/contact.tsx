import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Layout } from "@/components/site/Layout";
import { PageHeader, Section } from "@/components/site/Section";
import { MapPin, Mail, Phone, Clock } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Sumscript Schools, Uyo" },
      { name: "description", content: "Get in touch with Sumscript Schools, Uyo. Visit our campus, request information, or schedule a personal tour." },
      { property: "og:title", content: "Contact Sumscript Schools" },
      { property: "og:description", content: "Reach our admissions team in Uyo, Nigeria." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitting, setSubmitting] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      toast.success("Thank you — we'll be in touch shortly.");
      (e.target as HTMLFormElement).reset();
      setSubmitting(false);
    }, 700);
  }

  return (
    <Layout>
      <PageHeader eyebrow="Contact" title="We'd love to hear from you." description="Whether you're considering admission or simply want to learn more — our team is here to help." />

      <Section>
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            {[
              { icon: MapPin, t: "Visit us", b: "Sumscript Schools\nNo. 2 Phenson Street, Abak Road\nFederal Housing Estate, Uyo\nAkwa Ibom State, Nigeria" },
              { icon: Mail, t: "Email", b: "info@sumscriptschools.com\nadmissions@sumscriptschools.com" },
              { icon: Phone, t: "Call", b: "+234 802 350 1585" },
              { icon: Clock, t: "Office hours", b: "Mon – Fri · 7:30 AM – 4:30 PM\nSaturday tours by appointment" },
            ].map((c) => (
              <div key={c.t} className="flex gap-4 rounded-2xl border border-border bg-card p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-wine-soft text-wine">
                  <c.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display text-lg font-semibold">{c.t}</div>
                  <p className="mt-1 whitespace-pre-line text-sm text-muted-foreground">{c.b}</p>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={onSubmit} className="space-y-5 rounded-2xl border border-border bg-card p-8 shadow-sm lg:col-span-3">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" name="name" required />
              <Field label="Email" name="email" type="email" required />
              <Field label="Phone" name="phone" />
              <Field label="Subject" name="subject" />
            </div>
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-widest text-muted-foreground">Message</label>
              <textarea name="message" required rows={5} className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-wine focus:ring-2 focus:ring-wine/20" />
            </div>
            <button disabled={submitting} className="inline-flex w-full items-center justify-center rounded-full bg-wine px-6 py-3.5 text-sm font-semibold text-primary-foreground transition hover:bg-wine-deep disabled:opacity-60 sm:w-auto">
              {submitting ? "Sending…" : "Send Message"}
            </button>
          </form>
        </div>
      </Section>

      <Section className="bg-wine-soft/20">
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <div className="flex items-center gap-2 border-b border-border bg-card px-6 py-4">
            <MapPin className="h-5 w-5 text-wine" />
            <span className="font-display text-lg font-semibold">Find us on the map</span>
          </div>
          <iframe
            title="Sumscript Schools Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3971.0!2d7.9110152!3d5.0224477!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x105d57b5c6d85cad:0x8ff6071ac82311a2!2sSumscript%20School!5e0!3m2!1sen!2sng!4v1"
            width="100%"
            height="420"
            className="block"
            style={{ border: 1 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </Section>
    </Layout>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="mb-2 block text-xs font-semibold uppercase tracking-widest text-muted-foreground">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-wine focus:ring-2 focus:ring-wine/20"
      />
    </div>
  );
}
