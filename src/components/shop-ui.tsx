import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight, Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice, isSoldOut, productPhotos, type Product } from "@/lib/shop";
import type { ShopSection } from "@/lib/shop-structure";

export function SoldOutBadge() {
  return <span className="sold-out-badge">Sold Out</span>;
}

export function ProductCard({ product }: { product: Product }) {
  const [cover] = productPhotos(product);
  if (!cover) return null;
  return (
    <Link to="/product/$slug" params={{ slug: product.slug }} className="product-card">
      <div className="product-card-media">
        <img src={cover} alt={product.name} className="product-card-image" loading="lazy" />
        {isSoldOut(product) && <SoldOutBadge />}
      </div>
      <div className="product-card-body">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">{formatPrice(product.price, product.currency)}</p>
      </div>
    </Link>
  );
}

export function EmptyState({ title = "Nothing here just yet" }: { title?: string }) {
  return (
    <div className="empty-state">
      <Scissors size={26} strokeWidth={1.5} />
      <h2>{title}</h2>
      <p>
        Finished pieces are added as they are made. Tell me what you have in mind and I can make
        something like it for you.
      </p>
      <Button asChild variant="outline" size="lg">
        <Link to="/made-to-order/interest-form">
          Share your idea <ArrowRight />
        </Link>
      </Button>
    </div>
  );
}

export function ProductGrid({ products, label }: { products: Product[]; label: string }) {
  if (products.length === 0) return <EmptyState />;
  return (
    <div className="product-grid" aria-label={label}>
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}

export function SubcategoryChips({ section }: { section: ShopSection }) {
  return (
    <div className="subcategory-row">
      {section.subcategories.map((subcategory) => (
        <Link
          key={subcategory.slug}
          to="/shop/$section/$subcategory"
          params={{ section: section.slug, subcategory: subcategory.slug }}
          className="subcategory-chip"
        >
          {subcategory.name}
        </Link>
      ))}
    </div>
  );
}

export function PhotoCarousel({ name, images }: { name: string; images: readonly string[] }) {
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
              alt={`${name} — photo ${index + 1}`}
              className="product-detail-photo"
              loading={index === 0 ? "eager" : "lazy"}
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
