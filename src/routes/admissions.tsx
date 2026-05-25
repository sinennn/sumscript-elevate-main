import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { PageHeader, Section } from "@/components/site/Section";
import { MEDIA } from "@/lib/media";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/admissions")({
  head: () => ({
    meta: [
      { title: "Admissions — Sumscript Schools" },
      { name: "description", content: "Begin your child's Sumscript journey. Our admissions process is clear, personal, and built around the right fit for every family." },
      { property: "og:title", content: "Admissions at Sumscript Schools" },
      { property: "og:description", content: "How to apply, what we require, and what to expect." },
      { property: "og:image", content: MEDIA.studentPortrait },
    ],
  }),
  component: AdmissionsPage,
});

const steps = [
  { n: "01", t: "Inquire", b: "Submit an inquiry form or call our admissions office to learn more about Sumscript and our programmes." },
  { n: "02", t: "Visit & Tour", b: "Schedule a personal campus tour. Meet our leadership, see classrooms in session, and ask every question." },
  { n: "03", t: "Apply", b: "Complete the admission form and submit the required documents along with the application fee." },
  { n: "04", t: "Assessment", b: "Age-appropriate assessment and short interaction with the child and parents/guardians." },
  { n: "05", t: "Offer & Enrolment", b: "Successful candidates receive an offer letter. Complete enrolment and welcome to the Sumscript family." },
];

function AdmissionsPage() {
  return (
    <Layout>
      <PageHeader eyebrow="Admissions" title="Welcome to the beginning of something exceptional." description="Admissions for the upcoming session are now open across our Nursery and Primary levels." />

      <Section eyebrow="The Process" title="Five clear steps from inquiry to enrolment.">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="rounded-2xl border border-border bg-card p-7">
              <div className="font-display text-4xl font-semibold text-wine">{s.n}</div>
              <h3 className="mt-3 font-display text-xl font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.b}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-wine-soft/40" eyebrow="Requirements" title="What you'll need to apply.">
        <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
          {[
            "Completed application form",
            "Birth certificate (photocopy)",
            "Two recent passport photographs",
            "Most recent school report (where applicable)",
            "Transfer / testimonial letter (where applicable)",
            "Parent/Guardian valid ID",
          ].map((r) => (
            <div key={r} className="flex items-start gap-3 rounded-xl border border-border bg-card px-5 py-4">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-wine" />
              <span className="text-sm">{r}</span>
            </div>
          ))}
        </div>
      </Section>

      <section className="relative isolate overflow-hidden">
        <img src={MEDIA.studentTech} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-wine-deep/95 to-wine/85" />
        <div className="container-x py-24 text-white md:py-28">
          <h2 className="max-w-3xl font-display text-4xl font-semibold md:text-5xl">Ready to begin?</h2>
          <p className="mt-4 max-w-xl text-white/80">Reach out today — we'll guide you through every step of the application.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-wine-deep hover:bg-white/90">
              Contact Admissions <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold hover:bg-white/10">
              Book a Tour
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
