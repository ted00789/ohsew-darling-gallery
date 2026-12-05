import { useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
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

function GalleryCarousel({ name, images }: { name: string; images: readonly string[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const next = Math.max(0, Math.min(index, images.length - 1));
    track.scrollTo({ left: next * track.clientWidth });
    setCurrent(next);
  };

  return (
    <div className="gallery-carousel" aria-roledescription="carousel" aria-label={`${name} photos`}>
      <div
        ref={trackRef}
        className="gallery-carousel-track"
        tabIndex={0}
        onScroll={(event) => {
          const track = event.currentTarget;
          if (track.clientWidth > 0) setCurrent(Math.round(track.scrollLeft / track.clientWidth));
        }}
      >
        {images.map((image, index) => (
          <div className="gallery-carousel-slide" key={`${image}-${index}`}>
            <img
              src={image}
              alt={`${name} — illustrative sample ${index + 1}`}
              className="gallery-collection-photo"
              loading="lazy"
              draggable={false}
            />
          </div>
        ))}
      </div>
      {images.length > 1 && (
        <div className="gallery-carousel-controls">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="gallery-carousel-button"
            aria-label={`Previous photo for ${name}`}
            onClick={() => goTo(current - 1)}
            disabled={current === 0}
          >
            <ChevronLeft />
          </Button>
          <span className="gallery-carousel-count" aria-live="polite">
            {current + 1} / {images.length}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="gallery-carousel-button"
            aria-label={`Next photo for ${name}`}
            onClick={() => goTo(current + 1)}
            disabled={current === images.length - 1}
          >
            <ChevronRight />
          </Button>
        </div>
      )}
    </div>
  );
}

function Gallery() {
  const [group, setGroup] = useState<GalleryGroup | null>(null);
  const items = group ? galleryItems(group) : [];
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
                onClick={() => setGroup(entry.name)}
              >
                <img src={entry.image} alt={entry.alt} className="category-image gallery-photo" />
                <div className="category-body">
                  <h3>{entry.name}</h3>
                  <span className="category-link">
                    View collection <ArrowRight size={14} />
                  </span>
                </div>
              </Button>
            ))}
          </div>
        ) : (
          <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <Button variant="outline" onClick={() => setGroup(null)}>
                <ArrowLeft /> Girls &amp; Boys
              </Button>
              <h2>{group}</h2>
            </div>
            <p className="gallery-intro">
              All pieces are custom-made. Browse examples below and request something similar.
            </p>
            <p className="gallery-caption">Sample inspiration • Sarah’s own creations are coming soon.</p>
            <div className="gallery-grid" aria-label={`${group} picture gallery`}>
              {items.map((item) => (
                <article className="category-card gallery-item" key={item.name}>
                  <GalleryCarousel name={item.name} images={item.images} />
                  <div className="category-body gallery-collection-body">
                    <h3>{item.name}</h3>
                    <Button asChild variant="outline" className="gallery-request-button mt-4 w-full">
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
