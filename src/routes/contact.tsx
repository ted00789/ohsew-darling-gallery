import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Heart, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading, SocialLinks } from "@/components/site-shell";
import { pageHead } from "@/lib/sewing";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact",
      "Reach Sarah Manas at OhSEWDear by phone, or send a custom-order idea through the Interest/Idea Form.",
    ),
  component: Contact,
});

function Contact() {
  return (
    <>
      <PageHeading
        title="Say hello"
        description="Questions, a special date, or just want to know what is possible? Here is the fastest way to reach me."
      />
      <section className="section content-width contact-layout">
        <aside className="contact-info">
          <div className="eyebrow">
            <Heart size={14} /> A personal hello
          </div>
          <h2>Hi, I’m Sarah.</h2>
          <p>
            Every piece starts with a conversation. If you have a question about a finished piece or
            a custom order, the Interest/Idea Form is the best way to reach me — it comes straight to
            me and I can see exactly what you are after.
          </p>
          <div className="contact-detail">
            <Heart size={19} />
            <span>Sarah Manas · OhSEWDear</span>
          </div>
          <a className="contact-detail" href="tel:+12054278923">
            <Phone size={19} />
            (205) 427-8923
          </a>
          <div className="mt-8">
            <p className="mb-3! text-xs!">A little more inspiration</p>
            <SocialLinks />
          </div>
        </aside>
        <div className="contact-form-cta">
          <h2>Tell me about your idea</h2>
          <p>
            Share a few details — who it is for, favorite colors, a size, or a special occasion — and
            I will get back to you.
          </p>
          <Button asChild size="lg">
            <Link to="/made-to-order/interest-form">
              Open the Interest/Idea Form <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
