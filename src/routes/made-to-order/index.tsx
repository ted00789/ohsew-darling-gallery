import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/site-shell";
import { inspoPhotos, resolveImage } from "@/lib/images";
import { pageHead } from "@/lib/sewing";

export const Route = createFileRoute("/made-to-order/")({
  head: () =>
    pageHead(
      "Inspo Gallery",
      "Photographs of handmade pieces Sarah has made for other families — a starting point for your own.",
    ),
  component: InspoGallery,
});

function InspoGallery() {
  const photos = inspoPhotos.flatMap((photo) => {
    const url = resolveImage(photo.key);
    return url ? [{ url, alt: photo.alt }] : [];
  });

  return (
    <>
      <PageHeading
        title="Inspo Gallery"
        description="A look at pieces I’ve made over the years. Use them as a starting point — colors, fabrics, and details can all be changed."
      />
      <section className="section content-width">
        {photos.length === 0 ? (
          <div className="empty-state">
            <h2>Photographs coming soon</h2>
            <p>The gallery is being filled in. Tell me what you have in mind meanwhile.</p>
          </div>
        ) : (
          <div className="inspo-grid" aria-label="Inspiration photographs">
            {photos.map((photo) => (
              <img
                key={photo.url}
                src={photo.url}
                alt={photo.alt}
                className="inspo-photo"
                loading="lazy"
              />
            ))}
          </div>
        )}
      </section>
      <div className="inspo-sticky">
        <Button asChild size="lg">
          <Link to="/made-to-order/interest-form">
            Interest/Idea Form <ArrowRight />
          </Link>
        </Button>
      </div>
    </>
  );
}
