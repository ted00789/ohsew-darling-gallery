import { createFileRoute } from "@tanstack/react-router";
import { EmptyState } from "@/components/shop-ui";
import { ProductPageTemplate } from "@/components/product-page-template";
import { findProduct, formatPrice } from "@/lib/shop";
import { pageHead } from "@/lib/sewing";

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

  return <ProductPageTemplate key={product.slug} product={product} />;
}
