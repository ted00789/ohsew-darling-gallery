import { createFileRoute } from "@tanstack/react-router";
import { PageHeading, CustomBand } from "@/components/site-shell";
import { EmptyState, ProductGrid, SubcategoryChips } from "@/components/shop-ui";
import { findSubcategory } from "@/lib/shop-structure";
import { productsIn } from "@/lib/shop";
import { pageHead } from "@/lib/sewing";

export const Route = createFileRoute("/shop/$section/$subcategory")({
  head: ({ params }) => {
    const match = findSubcategory(params.section, params.subcategory);
    if (!match) return pageHead("Shop", "Handmade pieces from OhSEWDear.");
    return pageHead(
      `Shop ${match.subcategory.name} for ${match.section.name}`,
      `Finished, handmade ${match.subcategory.name.toLowerCase()} for ${match.section.name.toLowerCase()} from OhSEWDear.`,
    );
  },
  component: SubcategoryPage,
});

function SubcategoryPage() {
  const { section: sectionSlug, subcategory: subcategorySlug } = Route.useParams();
  const match = findSubcategory(sectionSlug, subcategorySlug);
  if (!match) return <EmptyState title="That collection isn’t here" />;

  const products = productsIn(match.section.slug, match.subcategory.slug);

  return (
    <>
      <PageHeading
        title={`${match.subcategory.name} for ${match.section.name}`}
        description="Every piece is one of a kind and ready to ship. Prices are shown with each piece."
      />
      <section className="section content-width">
        <SubcategoryChips section={match.section} />
        <ProductGrid products={products} label={`${match.subcategory.name} for ${match.section.name}`} />
      </section>
      <CustomBand />
    </>
  );
}
