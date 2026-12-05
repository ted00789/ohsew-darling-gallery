import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Heart, Instagram, Facebook, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { madeToOrderLinks, shopSections } from "@/lib/shop-structure";
import logo from "@/assets/logo.webp.asset.json";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(false);
  const shopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!shopOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!shopRef.current?.contains(event.target as Node)) setShopOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShopOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [shopOpen]);

  const closeAll = () => {
    setOpen(false);
    setShopOpen(false);
    setMobileShopOpen(false);
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" aria-label="OhSEWDear home" onClick={closeAll}>
          <img className="brand-logo" src={logo.url} alt="Oh SEW Dear vintage sewing machine logo" />
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          <Link to="/" className="nav-link" activeOptions={{ exact: true }} onClick={closeAll}>
            Home
          </Link>

          <div className="nav-shop" ref={shopRef}>
            <button
              type="button"
              className="nav-link nav-trigger"
              aria-expanded={shopOpen}
              aria-haspopup="true"
              onClick={() => setShopOpen((value) => !value)}
            >
              Shop Now <ChevronDown size={14} />
            </button>
            {shopOpen && (
              <div className="nav-dropdown">
                <div className="nav-columns">
                  {shopSections.map((section) => (
                    <div className="nav-column" key={section.slug}>
                      <p className="nav-column-title">
                        <Link
                          to="/shop/$section"
                          params={{ section: section.slug }}
                          onClick={closeAll}
                        >
                          {section.name}
                        </Link>
                      </p>
                      {section.subcategories.map((subcategory) => (
                        <Link
                          key={subcategory.slug}
                          to="/shop/$section/$subcategory"
                          params={{ section: section.slug, subcategory: subcategory.slug }}
                          className="nav-column-link"
                          onClick={closeAll}
                        >
                          {subcategory.name}
                        </Link>
                      ))}
                    </div>
                  ))}
                  <div className="nav-column">
                    <p className="nav-column-title">Made to Order</p>
                    {madeToOrderLinks.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        className="nav-column-link"
                        onClick={closeAll}
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link to="/contact" className="nav-link" onClick={closeAll}>
            Contact
          </Link>
        </nav>

        <Button
          variant="ghost"
          size="icon"
          className="mobile-menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>

      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <Link to="/" className="nav-link" onClick={closeAll}>
            Home
          </Link>
          <button
            type="button"
            className="nav-link mobile-group-toggle"
            aria-expanded={mobileShopOpen}
            onClick={() => setMobileShopOpen((value) => !value)}
          >
            Shop Now <ChevronDown size={14} />
          </button>
          {mobileShopOpen && (
            <div className="mobile-shop">
              {shopSections.map((section) => (
                <div className="mobile-shop-column" key={section.slug}>
                  <Link
                    to="/shop/$section"
                    params={{ section: section.slug }}
                    className="mobile-shop-title"
                    onClick={closeAll}
                  >
                    {section.name}
                  </Link>
                  {section.subcategories.map((subcategory) => (
                    <Link
                      key={subcategory.slug}
                      to="/shop/$section/$subcategory"
                      params={{ section: section.slug, subcategory: subcategory.slug }}
                      className="mobile-shop-link"
                      onClick={closeAll}
                    >
                      {subcategory.name}
                    </Link>
                  ))}
                </div>
              ))}
              <div className="mobile-shop-column">
                <span className="mobile-shop-title">Made to Order</span>
                {madeToOrderLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="mobile-shop-link"
                    onClick={closeAll}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
          <Link to="/contact" className="nav-link" onClick={closeAll}>
            Contact
          </Link>
        </nav>
      )}
    </header>
  );
}

export function SocialLinks() {
  return (
    <div className="footer-social">
      <a
        href="https://www.instagram.com/ohsewdear"
        target="_blank"
        rel="noreferrer"
        aria-label="OhSEWDear on Instagram"
      >
        <Instagram size={19} />
      </a>
      <a
        href="https://www.facebook.com/share/1EDcSmoEYs/"
        target="_blank"
        rel="noreferrer"
        aria-label="OhSEWDear on Facebook"
      >
        <Facebook size={19} />
      </a>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="content-width">
        <div className="footer-main">
          <div>
            <Link to="/" className="footer-brand">
              OhSEWDear
            </Link>
            <p className="footer-tagline">Handmade creations for those dearest to you.</p>
          </div>
          <div className="flex flex-wrap gap-6 text-xs text-muted-foreground">
            <Link to="/shop">Shop Now</Link>
            <Link to="/made-to-order">Inspo Gallery</Link>
            <Link to="/made-to-order/interest-form">Interest/Idea Form</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <SocialLinks />
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} OhSEWDear. Made with love by Sarah Manas.</span>
          <a href="tel:+12054278923">(205) 427-8923</a>
        </div>
      </div>
    </footer>
  );
}

export function PageHeading({ title, description }: { title: string; description: string }) {
  return (
    <div className="page-heading">
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}

export function CustomBand() {
  return (
    <section className="personal-band">
      <Heart className="mx-auto text-primary" size={24} strokeWidth={1.4} />
      <h2>A little idea. A lot of love.</h2>
      <p>
        Something for a little one, a special celebration, or a place you call home.
        <br className="hidden sm:block" /> Let’s make a piece that’s just right for you.
      </p>
      <Button asChild size="lg">
        <Link to="/made-to-order/interest-form">
          Share your idea <ArrowRight />
        </Link>
      </Button>
    </section>
  );
}
