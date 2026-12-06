import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Heart, Scissors, Sparkles, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CustomBand } from "@/components/site-shell";
import { pageHead } from "@/lib/sewing";
import hero from "@/assets/sewing-red-dress.jpeg.asset.json";
import clothing from "@/assets/home-kids-red-dress.jpeg.asset.json";
import bows from "@/assets/home-hair-three-bows.jpeg.asset.json";
import home from "@/assets/home-pink-gingham-bow.jpeg.asset.json";
import madeToOrder from "@/assets/made-to-order-sewing.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Custom Handmade Clothing & Creations",
      "Discover handmade children’s clothing, accessories, and home decorations by Sarah Manas. Shop one-of-a-kind pieces or request custom sewing made just for you.",
    ),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="hero">
        <img
          className="hero-photo"
          src={hero.url}
          alt="Red heart-print dress, fabric bows, and sewing supplies on a linen worktable"
          fetchPriority="high"
        />
        <div className="content-width hero-content">
          <div className="hero-copy">
            <div className="eyebrow">
              <Scissors size={15} /> Thoughtfully stitched. Lovingly made.
            </div>
            <p className="hero-brand">OhSEWDear — by Sarah Manas</p>
            <h1>
              Handmade creations
              <br />
              for those <em>dearest</em>
              <br />
              to you.
            </h1>
            <p className="hero-summary">
              From little outfits to treasured keepsakes, each piece is made just for you — with
              care in every stitch.
            </p>
            <div className="hero-actions">
              <Button asChild size="lg">
                <Link to="/shop">
                  Shop Now <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/made-to-order/interest-form">Interest/Idea Form</Link>
              </Button>
            </div>
            <div className="hero-note">
              <Heart size={13} /> A personal touch, from my sewing room to you.
            </div>
          </div>
        </div>
      </section>
      <div className="trust-strip">
        <span>
          <Sparkles size={16} /> One of a Kind
        </span>
        <span>
          <Scissors size={16} /> Made to Order
        </span>
        <span>
          <Leaf size={16} /> Handmade by Sarah
        </span>
      </div>
      <section className="section content-width">
        <div className="section-heading">
          <h2>Something special, just for you</h2>
          <p>
            Custom kids’ clothing, hair accessories, home decorations, birthday details,
            <br className="hidden md:block" /> quilts, embroidery & appliqué — made to make you
            smile.
          </p>
        </div>
        <div className="category-grid home-category-grid">
          <Link to="/shop" className="category-card">
            <div className="overflow-hidden">
              <img
                className="category-image home-category-image"
                src={clothing.url}
                alt="Kids’ Clothing — sample inspiration"
                loading="lazy"
              />
            </div>
            <div className="category-body">
              <h3>Kids’ Clothing</h3>
              <p>Little outfits for big memories. Made for your one-of-a-kind little ones.</p>
              <span className="category-link">
                Browse to shop <ArrowRight size={14} />
              </span>
            </div>
          </Link>
          <Link to="/shop/$section" params={{ section: "accessories" }} className="category-card">
            <div className="overflow-hidden">
              <img
                className="category-image home-category-image"
                src={bows.url}
                alt="Accessories — sample inspiration"
                loading="lazy"
              />
            </div>
            <div className="category-body">
              <h3>Accessories</h3>
              <p>Sweet bows and pretty little details to brighten every day.</p>
              <span className="category-link">
                Browse to shop <ArrowRight size={14} />
              </span>
            </div>
          </Link>
          <Link to="/shop/$section" params={{ section: "misc" }} className="category-card">
            <div className="overflow-hidden">
              <img
                className="category-image home-category-image"
                src={home.url}
                alt="Home & Celebrations — sample inspiration"
                loading="lazy"
              />
            </div>
            <div className="category-body">
              <h3>Home &amp; Celebrations</h3>
              <p>Thoughtful touches for cozy homes and moments worth celebrating.</p>
              <span className="category-link">
                Browse to shop <ArrowRight size={14} />
              </span>
            </div>
          </Link>
          <Link to="/made-to-order/interest-form" className="category-card">
            <div className="overflow-hidden">
              <img
                className="category-image home-category-image"
                src={madeToOrder.url}
                alt="Made to Order — sewing floral fabric beside a dress sketch"
                loading="lazy"
              />
            </div>
            <div className="category-body">
              <h3>Made to Order</h3>
              <p>No perfect piece yet? Tell me your idea and I’ll make it just for you.</p>
              <span className="category-link">
                Share your idea <ArrowRight size={14} />
              </span>
            </div>
          </Link>
        </div>
      </section>
      <CustomBand />
    </>
  );
}
