import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { PageHeader, Section } from "@/components/site/Section";
import { MEDIA } from "@/lib/media";
import { Calculator, Languages, FlaskConical, Laptop, Globe, Palette, Music, Dumbbell } from "lucide-react";

export const Route = createFileRoute("/academics")({
  head: () => ({
    meta: [
      { title: "Academics — Sumscript Schools" },
      { name: "description", content: "Our nursery and primary curriculum is structured, modern, and student-focused — designed to develop strong thinkers and leaders." },
      { property: "og:title", content: "Academics at Sumscript Schools" },
      { property: "og:description", content: "Curriculum, subjects, and teaching philosophy at Sumscript Schools, Uyo." },
      { property: "og:image", content: MEDIA.studyFocus },
    ],
  }),
  component: AcademicsPage,
});

const subjects = [
  { icon: Calculator, t: "Mathematics" },
  { icon: Languages, t: "English & Literature" },
  { icon: FlaskConical, t: "Sciences" },
  { icon: Laptop, t: "ICT & Coding" },
  { icon: Globe, t: "Social Studies" },
  { icon: Palette, t: "Creative Arts" },
  { icon: Music, t: "Music & Performance" },
  { icon: Dumbbell, t: "Physical Education" },
];

const levels = [
  { name: "Nursery", years: "Ages 2 – 5", img: MEDIA.classroom, body: "A warm, structured early-years programme that builds language, numeracy, and social skills through play, song, and guided discovery.", points: ["Phonics & early literacy", "Number sense & counting", "Motor skills & creative play", "Manners & character formation"] },
  { name: "Primary", years: "Ages 6 – 11", img: MEDIA.studyFocus, body: "A rigorous foundation across core academic subjects, paired with character formation, public speaking, and creative expression.", points: ["Core curriculum mastery", "Reading & writing fluency", "Inquiry-based science", "Leadership & service"] },
];

function AcademicsPage() {
  return (
    <Layout>
      <PageHeader eyebrow="Academics" title="A structured, modern, student-focused curriculum." description="Two programmes. One philosophy. Every Sumscript student is taught to think clearly, work diligently, and lead with character." />

      <Section>
        <div className="space-y-20">
          {levels.map((l, i) => (
            <div key={l.name} className={`grid items-center gap-10 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <img src={l.img} alt={l.name} className="aspect-[4/3] w-full rounded-2xl object-cover shadow-lg" />
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.22em] text-wine">{l.years}</div>
                <h3 className="mt-2 font-display text-4xl font-semibold">{l.name} School</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{l.body}</p>
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {l.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-wine" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-wine-soft/40" eyebrow="Subjects" title="A balanced, comprehensive curriculum." align="center">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {subjects.map((s) => (
            <div key={s.t} className="flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center">
              <s.icon className="h-7 w-7 text-wine" />
              <span className="mt-3 text-sm font-medium">{s.t}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Our Philosophy" title="Structured by design. Personal in practice.">
        <div className="grid gap-10 lg:grid-cols-2">
          <p className="text-lg leading-relaxed text-muted-foreground">
            We believe great education is neither rigid nor rudderless. At Sumscript, every lesson follows a clear structure — clear objectives, focused practice, honest feedback — while every student is seen, known, and guided as an individual. Teachers are mentors. Classrooms are communities. Excellence is the standard, not the exception.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Our small class sizes, rigorous assessment culture, and emphasis on values mean students leave Sumscript not only academically strong, but emotionally intelligent, articulate, and ready for the world ahead of them.
          </p>
        </div>
      </Section>
    </Layout>
  );
}
