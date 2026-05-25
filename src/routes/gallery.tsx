import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { PageHeader } from "@/components/site/Section";
import { GALLERY } from "@/lib/media";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Sumscript Schools" },
      { name: "description", content: "Moments from life at Sumscript Schools — classrooms, ceremonies, technology, and the everyday spirit of our community." },
      { property: "og:title", content: "Sumscript Schools Gallery" },
      { property: "og:description", content: "A visual story of life at Sumscript Schools, Uyo." },
      { property: "og:image", content: GALLERY[0].src },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <Layout>
      <PageHeader eyebrow="Gallery" title="Life at Sumscript, in pictures." description="A visual story of our students, classrooms, and the moments that define who we are." />
      <section className="py-20">
        <div className="container-x">
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
            {GALLERY.map((img, i) => (
              <figure key={i} className="mb-5 break-inside-avoid overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                <img src={img.src} alt={img.alt} className="w-full transition duration-700 hover:scale-[1.02]" />
                <figcaption className="px-4 py-3 text-xs text-muted-foreground">{img.alt}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
