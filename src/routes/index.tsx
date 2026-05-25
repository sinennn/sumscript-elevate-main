import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Section } from "@/components/site/Section";
import { MEDIA } from "@/lib/media";
import { ArrowRight, ShieldCheck, GraduationCap, Sparkles, BookOpen, Users, Award } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sumscript Schools — Premier Nursery, Primary & Secondary in Uyo" },
      { name: "description", content: "Sumscript Schools, Uyo — a premier nursery and primary school building tomorrow's leaders through academic excellence and strong values." },
      { property: "og:title", content: "Sumscript Schools — Learning Makes You King" },
      { property: "og:description", content: "Premier nursery and primary education in Uyo, Nigeria." },
      { property: "og:image", content: MEDIA.hero },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <Layout>
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src={MEDIA.hero} alt="Sumscript students" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-wine-deep/90 via-wine-deep/75 to-black/70" />
        </div>
        <div className="container-x flex min-h-[88vh] flex-col justify-center py-24 text-white">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            Uyo · Akwa Ibom · Est. Excellence
          </div>
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-semibold leading-[1.05] md:text-7xl">
            Where discipline meets discovery,<br />and learning makes you king.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80">
            A premier nursery and primary institution shaping confident, principled, and globally-minded young leaders in the heart of Uyo.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/admissions" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-wine-deep shadow-lg transition hover:bg-white/90">
              Begin Application <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/about" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10">
              Discover Sumscript
            </Link>
          </div>
          <div className="mt-16 grid max-w-2xl grid-cols-3 gap-8 border-t border-white/15 pt-8 text-white/85">
            {[
              { k: "4+", v: "Years shaping leaders" },
              { k: "98%", v: "Parent satisfaction" },
              { k: "1:12", v: "Teacher-to-pupil ratio" },
            ].map((s) => (
              <div key={s.v}>
                <div className="font-display text-3xl font-semibold text-white md:text-4xl">{s.k}</div>
                <div className="mt-1 text-xs uppercase tracking-widest text-white/60">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <Section eyebrow="Why Sumscript" title="A foundation built on excellence and character." description="Every classroom, every lesson, every interaction is intentionally designed to nurture brilliant minds and noble character.">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: GraduationCap, title: "Academic Excellence", body: "Rigorous, modern curriculum aligned with national and international standards — taught by passionate, qualified educators." },
            { icon: ShieldCheck, title: "Discipline & Values", body: "We cultivate respect, integrity, and responsibility. Our students grow into principled leaders, not just high scorers." },
            { icon: Sparkles, title: "Innovation & Inquiry", body: "From STEM and ICT to drone technology and the arts — students explore, build, and create with confidence." },
          ].map((h) => (
            <div key={h.title} className="group rounded-2xl border border-border bg-card p-8 transition hover:-translate-y-1 hover:border-wine/40 hover:shadow-xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-wine-soft text-wine">
                <h.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold">{h.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{h.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* PROGRAMS */}
      <Section eyebrow="Our Programs" title="A complete journey through the early years.">
        <div className="grid gap-8 md:grid-cols-2">
          {[
            { level: "Nursery", years: "Ages 2 – 5", img: MEDIA.classroom, body: "Joyful, structured early years where curiosity is sparked and foundational habits are formed." },
            { level: "Primary", years: "Ages 6 – 11", img: MEDIA.studyFocus, body: "Strong literacy, numeracy, and character formation in a stimulating, well-disciplined environment." },
          ].map((p) => (
            <Link to="/academics" key={p.level} className="group overflow-hidden rounded-2xl border border-border bg-card transition hover:-translate-y-1 hover:shadow-2xl">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={p.img} alt={p.level} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-wine-deep/70 to-transparent" />
                <div className="absolute bottom-4 left-5 text-white">
                  <div className="text-[11px] uppercase tracking-widest text-white/80">{p.years}</div>
                  <div className="font-display text-2xl font-semibold">{p.level}</div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-wine">
                  Explore curriculum <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* SPLIT FEATURE */}
      <section className="bg-wine-soft/40 py-20 md:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <img src={MEDIA.ceremony} alt="School celebration" className="rounded-2xl shadow-xl" />
            <div className="absolute -bottom-6 -right-6 hidden rounded-xl bg-wine-deep px-6 py-5 text-white shadow-2xl md:block">
              <div className="font-display text-3xl font-semibold">Tradition</div>
              <div className="text-xs uppercase tracking-widest text-white/70">& Pride</div>
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.22em] text-wine">A community of excellence</div>
            <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">More than a school — a culture of becoming.</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              At Sumscript, every child is known by name and nurtured in purpose. Through ceremony,
              service, sport, and scholarship, we build the disciplines that produce leaders families are proud of.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { icon: BookOpen, t: "Modern curriculum" },
                { icon: Users, t: "Small, focused classes" },
                { icon: ShieldCheck, t: "Safe, secure campus" },
                { icon: Award, t: "Award-winning culture" },
              ].map((i) => (
                <div key={i.t} className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3">
                  <i.icon className="h-5 w-5 text-wine" />
                  <span className="text-sm font-medium">{i.t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <Section eyebrow="Voices of Sumscript" title="Trusted by families across Akwa Ibom.">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { name: "Mrs. Ekanem", role: "Parent, Primary 4", quote: "My daughter has grown in confidence and discipline. The teachers truly care, and it shows in everything she does." },
            { name: "Mr. Okon", role: "Parent, Primary 2", quote: "The structure and academic standards here are unmatched in Uyo. Sumscript is shaping my son into a young leader." },
            { name: "Mrs. Ifiok A.", role: "Parent, Nursery 3", quote: "Sumscript taught us that learning truly does make you king. The values our child is gaining are remarkable." },
          ].map((t) => (
            <figure key={t.name} className="rounded-2xl border border-border bg-card p-7 shadow-sm">
              <p className="font-display text-lg leading-relaxed text-foreground">“{t.quote}”</p>
              <figcaption className="mt-6">
                <div className="text-sm font-semibold">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="relative isolate overflow-hidden">
        <img src={MEDIA.studentPortrait} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-wine-deep/95 via-wine-deep/90 to-wine/80" />
        <div className="container-x py-24 text-white md:py-32">
          <h2 className="max-w-3xl font-display text-4xl font-semibold md:text-6xl">
            Give your child a foundation worth building a future on.
          </h2>
          <p className="mt-5 max-w-xl text-white/80">
            Admissions for the upcoming session are now open. Schedule a campus tour or begin your application today.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/admissions" className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-wine-deep hover:bg-white/90">
              Apply Now
            </Link>
            <Link to="/contact" className="rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold hover:bg-white/10">
              Schedule a Tour
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
