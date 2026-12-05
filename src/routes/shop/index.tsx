import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHeading, CustomBand } from "@/components/site-shell";
import { shopSections } from "@/lib/shop-structure";
import { pageHead } from "@/lib/sewing";

export const Route = createFileRoute("/shop/")({
  head: () =>
    pageHead(
      "Shop Now",
      "Browse finished handmade pieces by Girls, Boys, Accessories, and Misc at OhSEWDear.",
    ),
  component: ShopHome,
});

function ShopHome() {
  return (
    <>
      <PageHeading
        title="Shop Now"
        description="Finished pieces, ready to go to a new home. Each one is handmade by Sarah — when a piece is gone, it is gone."
      />
      <section className="section content-width">
        <div className="shop-section-grid">
          {shopSections.map((section) => (
            <article className="shop-section-card" key={section.slug}>
              <h2>
                <Link to="/shop/$section" params={{ section: section.slug }}>
                  {section.name}
                </Link>
              </h2>
              <p>{section.blurb}</p>
              <ul className="shop-section-links">
                {section.subcategories.map((subcategory) => (
                  <li key={subcategory.slug}>
                    <Link
                      to="/shop/$section/$subcategory"
                      params={{ section: section.slug, subcategory: subcategory.slug }}
                    >
                      {subcategory.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link to="/shop/$section" params={{ section: section.slug }} className="category-link">
                Browse {section.name} <ArrowRight size={14} />
              </Link>
            </article>
          ))}
        </div>
      </section>
      <CustomBand />
    </>
  );
}
