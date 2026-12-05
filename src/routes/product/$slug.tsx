import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/site-shell";
import { EmptyState, PhotoCarousel, SoldOutBadge } from "@/components/shop-ui";
import { canPurchase, findProduct, formatPrice, isSoldOut, productPhotos } from "@/lib/shop";
import { findSubcategory } from "@/lib/shop-structure";
import { pageHead, similarDescription } from "@/lib/sewing";

export const Route = createFileRoute("/product/$slug")({
  head: ({ params }) => {
    const product = findProduct(params.slug);
    if (!product) return pageHead("Piece", "Handmade pieces from OhSEWDear.");
    return pageHead(
      product.name,
      product.description ||
        `${product.name} — a finished handmade piece from OhSEWDear, ${formatPrice(product.price, product.currency)}.`,
    );
  },
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const product = findProduct(slug);
  if (!product) return <EmptyState title="This piece has found its home" />;

  const photos = productPhotos(product);
  const soldOut = isSoldOut(product);
  const category = findSubcategory(product.section, product.subcategory);

  return (
    <>
      <PageHeading
        title={product.name}
        description={category ? `${category.section.name} · ${category.subcategory.name}` : "A handmade piece from OhSEWDear"}
      />
      <section className="section content-width product-layout">
        <div className="product-media">
          <PhotoCarousel name={product.name} images={photos} />
        </div>
        <div className="product-info">
          <div className="product-price-row">
            <span className="product-price">{formatPrice(product.price, product.currency)}</span>
            {soldOut && <SoldOutBadge />}
          </div>
          {product.description && <p className="product-description">{product.description}</p>}
          {product.details.length > 0 && (
            <ul className="product-details">
              {product.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          )}

          {soldOut ? (
            <div className="product-buy product-buy--off">
              <Button size="lg" disabled>
                Sold Out
              </Button>
              <p className="product-note">
                This piece is gone, but I can make something like it. Tell me what you’d love.
              </p>
            </div>
          ) : canPurchase(product) ? (
            <div className="product-buy">
              {product.stripeLinks.map((link) => (
                <Button asChild key={link.url} size="lg">
                  <a href={link.url} target="_blank" rel="noreferrer">
                    Buy Now — {link.label} <ArrowRight />
                  </a>
                </Button>
              ))}
              <p className="product-note">
                <Lock size={12} /> Checkout is securely handled by Stripe.
              </p>
            </div>
          ) : (
            <div className="product-buy product-buy--off">
              <Button size="lg" disabled>
                Buy Now
              </Button>
              <p className="product-note">
                The payment link for this piece isn’t connected yet. Ask me about it and I’ll sort
                it out for you.
              </p>
            </div>
          )}

          <div className="product-alt">
            <Button asChild variant="outline">
              <Link
                to="/made-to-order/interest-form"
                search={{ description: similarDescription(product.name) }}
              >
                Request something similar <ArrowRight />
              </Link>
            </Button>
            <Link to="/shop" className="product-back">
              <ArrowLeft /> Back to the shop
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
