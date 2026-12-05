import { createFileRoute } from "@tanstack/react-router";
import { PageHeading, CustomBand } from "@/components/site-shell";
import { EmptyState, ProductGrid, SubcategoryChips } from "@/components/shop-ui";
import { findSection } from "@/lib/shop-structure";
import { productsIn } from "@/lib/shop";
import { pageHead } from "@/lib/sewing";

export const Route = createFileRoute("/shop/$section/")({
  head: ({ params }) => {
    const section = findSection(params.section);
    if (!section) return pageHead("Shop", "Handmade pieces from OhSEWDear.");
    return pageHead(
      `Shop ${section.name}`,
      `${section.blurb} Finished, handmade pieces by Sarah Manas at OhSEWDear.`,
    );
  },
  component: SectionPage,
});

function SectionPage() {
  const { section: sectionSlug } = Route.useParams();
  const section = findSection(sectionSlug);
  if (!section) return <EmptyState title="That collection isn’t here" />;

  const products = productsIn(section.slug);

  return (
    <>
      <PageHeading title={section.name} description={section.blurb} />
      <section className="section content-width">
        <SubcategoryChips section={section} />
        <ProductGrid products={products} label={`${section.name} pieces`} />
      </section>
      <CustomBand />
    </>
  );
}
