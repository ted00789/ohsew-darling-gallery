import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading, CustomBand } from "@/components/site-shell";
import { galleryGroups, galleryItems, similarDescription, pageHead, type GalleryGroup } from "@/lib/sewing";
export const Route = createFileRoute("/gallery")({
  head: () =>
    pageHead(
      "Gallery & Inspiration",
      "Explore inspiration for custom handmade clothing, bows, quilts, embroidery, and gifts from OhSEWDear.",
    ),
  component: Gallery,
});
function Gallery() {
  const [group, setGroup] = useState<GalleryGroup | null>(null);
  const [filter, setFilter] = useState("All");
  const items = group ? galleryItems(group, filter) : [];
  const availableCategories = group ? [...new Set(galleryItems(group).map((item) => item.category))] : [];
  return (
    <>
      <PageHeading
        title="A little inspiration"
        description="Find a starting point for something uniquely yours. Different colors, a personal detail, a whole new idea — there’s room to make it your own."
      />
      <section className="section content-width">
        {group === null ? (
          <div className="gallery-entry-grid">
            {galleryGroups.map((entry) => (
              <Button
                key={entry.name}
                variant="ghost"
                className="category-card gallery-choice"
                onClick={() => { setGroup(entry.name); setFilter("All"); }}
              >
                <img src={entry.image} alt={entry.alt} className="category-image gallery-photo" />
                <div className="category-body">
                  <h3>{entry.name}</h3>
                  <span className="category-link">View collection <ArrowRight size={14} /></span>
                </div>
              </Button>
            ))}
          </div>
        ) : (
          <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <Button variant="outline" onClick={() => { setGroup(null); setFilter("All"); }}>
                <ArrowLeft /> Girls &amp; Boys
              </Button>
              <h2>{group}</h2>
            </div>
        <div className="filter-row" aria-label="Gallery categories">
          {["All", ...availableCategories].map((c) => (
            <Button
              key={c}
              variant={filter === c ? "default" : "outline"}
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              size="sm"
            >
              {c}
            </Button>
          ))}
        </div>
        <p className="gallery-caption">
          Sample inspiration • Sarah’s own creations are coming soon.
        </p>
        <div className="gallery-grid">
          {items.map((item) => (
            <article className="category-card" key={item.name}>
              <img
                src={item.image}
                alt={item.name + " — illustrative sample"}
                className="category-image gallery-photo"
                loading="lazy"
              />
              <div className="category-body">
                <p className="sample-label">{item.category}</p>
                <h3>{item.name}</h3>
                <Button asChild variant="link" className="p-0 mt-2">
                  <Link to="/contact" search={{ description: similarDescription(item.name) }}>
                    Request Similar <ArrowRight />
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
          </>
        )}
      </section>
      {group !== null && <CustomBand />}
    </>
  );
}
