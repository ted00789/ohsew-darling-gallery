import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Info, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PhotoCarousel, SoldOutBadge } from "@/components/shop-ui";
import { canPurchase, formatPrice, isSoldOut, productPhotos, type Product } from "@/lib/shop";
import { similarDescription } from "@/lib/sewing";

/** Shared storefront template: adding a catalog record creates a page with this layout. */
export function ProductPageTemplate({ product }: { product: Product }) {
  const soldOut = isSoldOut(product);

  return (
    <section className="section content-width product-layout">
      <div className="product-media">
        <PhotoCarousel name={product.name} images={productPhotos(product)} />
      </div>
      <div className="product-info">
        <h1 className="product-title">{product.name}</h1>
        {product.description && <p className="product-description">{product.description}</p>}
        {product.details.length > 0 && (
          <ul className="product-details">
            {product.details.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
        )}
        <div className="product-price-row">
          <span className="product-price">{formatPrice(product.price, product.currency)}</span>
          {soldOut && <SoldOutBadge />}
        </div>
        {soldOut ? (
          <div className="product-buy product-buy--off">
            <Button size="lg" disabled>Sold Out</Button>
            <p className="product-note">
              This piece is gone, but I can make something like it. Tell me what you’d love.
            </p>
          </div>
        ) : canPurchase(product) ? (
          <div className="product-buy">
            {product.stripeLinks.map((link) => (
              <Button asChild key={link.url} size="lg">
                <a href={link.url} target="_blank" rel="noreferrer">Buy Now</a>
              </Button>
            ))}
            <p className="product-note"><Lock size={12} /> Checkout is securely handled by Stripe.</p>
          </div>
        ) : (
          <div className="product-buy product-buy--off">
            <Button size="lg" disabled>Buy Now</Button>
            <p className="product-note">
              The payment link for this piece isn’t connected yet. Ask me about it and I’ll sort
              it out for you.
            </p>
          </div>
        )}
        <p className="product-unique-note">
          <Info size={12} />
          Each piece is unique and sold individually. To buy more than one item, please complete
          checkout separately for each piece. Thank you!
        </p>
        <div className="product-alt">
          <Button asChild variant="outline">
            <Link to="/made-to-order/interest-form" search={{ description: similarDescription(product.name) }}>
              Request something similar <ArrowRight />
            </Link>
          </Button>
          <Link to="/shop" className="product-back"><ArrowLeft /> Back to the shop</Link>
        </div>
      </div>
    </section>
  );
}