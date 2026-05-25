import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { PageHeader, Section } from "@/components/site/Section";
import { MEDIA } from "@/lib/media";
import { Compass, Heart, ShieldCheck, Sparkles } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Sumscript Schools, Uyo" },
      { name: "description", content: "Discover the story, vision, and values behind Sumscript Schools — Uyo's premier nursery and primary institution." },
      { property: "og:title", content: "About Sumscript Schools" },
      { property: "og:description", content: "Our story, our mission, and the values that shape every Sumscript student." },
      { property: "og:image", content: MEDIA.ceremony },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <Layout>
      <PageHeader eyebrow="About Us" title="A school built on discipline, scholarship, and quiet ambition." description="For over a decade, Sumscript Schools has been a trusted name in Uyo — quietly raising a generation of confident, capable, character-rich young Nigerians." />

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <img src={MEDIA.ceremony} alt="School community" className="rounded-2xl shadow-lg" />
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.22em] text-wine">Our Story</div>
            <h2 className="mt-3 font-display text-4xl font-semibold">Founded on a single conviction: learning makes you king.</h2>
            <div className="mt-5 space-y-4 leading-relaxed text-muted-foreground">
              <p>Sumscript Schools was established in Uyo with a clear mission — to give Nigerian children an education that combines academic seriousness with deep moral grounding. From a modest beginning, the school has grown into a thriving nursery and primary community, trusted by families across Akwa Ibom and beyond.</p>
              <p>Our motto, <em className="text-wine-deep">“Learning Makes You King,”</em> is more than a phrase. It is the belief that disciplined study, guided character formation, and exposure to ideas are the surest path to a dignified, impactful life.</p>
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-wine-soft/40" eyebrow="Vision & Mission" title="Clarity of purpose. Quality of practice." align="center">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-wine-soft text-wine"><Compass className="h-5 w-5" /></div>
            <h3 className="mt-5 font-display text-2xl font-semibold">Our Vision</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">To be the most trusted institution in Akwa Ibom for raising disciplined, intellectually curious, and morally grounded young leaders prepared for global relevance.</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-wine-soft text-wine"><Heart className="h-5 w-5" /></div>
            <h3 className="mt-5 font-display text-2xl font-semibold">Our Mission</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">To deliver a structured, modern education rooted in strong values — equipping every Sumscript child with the knowledge, character, and confidence to lead.</p>
          </div>
        </div>
      </Section>

      <Section eyebrow="Our Values" title="The principles that shape every classroom.">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: ShieldCheck, t: "Discipline", b: "Order, responsibility, and respect — the daily habits that produce extraordinary outcomes." },
            { icon: Sparkles, t: "Excellence", b: "We pursue mastery in academics, character, sport, and creativity — never settling for average." },
            { icon: Heart, t: "Integrity", b: "Honesty in word, fairness in action. Our students are known for who they are, not just what they achieve." },
          ].map((v) => (
            <div key={v.t} className="rounded-2xl border border-border bg-card p-8">
              <v.icon className="h-8 w-8 text-wine" />
              <h3 className="mt-5 font-display text-xl font-semibold">{v.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{v.b}</p>
            </div>
          ))}
        </div>
      </Section>
    </Layout>
  );
}
