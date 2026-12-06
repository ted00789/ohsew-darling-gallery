import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeading } from "@/components/site-shell";
import { pageHead } from "@/lib/sewing";
import { storePolicies } from "@/lib/policies";

const policiesUrl = "https://ohsew-darling-gallery.lovable.app/policies";

export const Route = createFileRoute("/policies")({
  head: () => {
    const head = pageHead(
      "Terms & Policies",
      "Read OhSEWDear’s terms of service, shipping, returns and refunds, and privacy policies for handmade purchases and custom orders.",
    );
    return {
      ...head,
      meta: [...head.meta, { property: "og:url", content: policiesUrl }],
      links: [{ rel: "canonical", href: policiesUrl }],
    };
  },
  component: Policies,
});

function PolicyContact() {
  return (
    <p>
      Questions about these terms? Please reach out through the{" "}
      <Link to="/made-to-order/interest-form">Interest/Idea Form</Link>.
    </p>
  );
}

function Policies() {
  const { shipping } = storePolicies;

  return (
    <>
      <PageHeading
        title="Terms & Policies"
        description="A few helpful details about ordering, shipping, returns, and how your information is cared for."
      />
      <div className="section content-width policies-content">
        <section className="policy-section" aria-labelledby="terms-heading">
          <h2 id="terms-heading">Terms of Service</h2>
          <p>
            Welcome to OhSEWDear! These Terms of Service apply to all purchases made through
            ohsewdear.com.
          </p>

          <h3>About Our Products</h3>
          <p>
            Every piece is handmade by Sarah. Because items are one-of-a-kind or made in small
            batches, slight variations in color, stitching, or finish are normal and part of the
            handmade charm. Product photos are of the actual item or a very close representation.
          </p>

          <h3>Orders</h3>
          <p>
            Placing an order means you agree to these terms. We reserve the right to cancel any
            order if an item is no longer available or if we suspect fraudulent activity. If that
            happens, you will receive a full refund.
          </p>

          <h3>Custom Orders</h3>
          <p>
            Custom pieces are arranged through the Interest/Idea Form. Custom orders may have
            different timelines, pricing, and deposit requirements, which will be confirmed with you
            in writing before work begins.
          </p>

          <h3>Pricing &amp; Payment</h3>
          <p>
            All prices are in {storePolicies.paymentCurrency}. Payment is processed securely through{" "}
            {storePolicies.paymentProcessor}. By completing a purchase you authorize the charge for
            the item(s) plus applicable shipping.
          </p>

          <h3>Limitation of Liability</h3>
          <p>
            OhSEWDear is not responsible for any indirect or consequential damages arising from the
            use or inability to use our products or website.
          </p>

          <h3>Contact</h3>
          <PolicyContact />
        </section>

        <section className="policy-section" aria-labelledby="shipping-heading">
          <h2 id="shipping-heading">Shipping Policy</h2>
          <p>
            We ship all orders within {shipping.dispatchBusinessDaysMin}–
            {shipping.dispatchBusinessDaysMax} business days after payment is received
            (Monday–Friday, excluding holidays).
          </p>

          <h3>Shipping Cost</h3>
          <p>
            A flat rate of ${shipping.flatRateUsd} is charged on every order, regardless of size or
            number of items.
          </p>

          <h3>Where We Ship</h3>
          <p>
            We currently ship within the United States. If you need international shipping, please
            contact us through the <Link to="/made-to-order/interest-form">Interest/Idea Form</Link>{" "}
            before ordering.
          </p>

          <h3>Tracking</h3>
          <p>
            Once your order ships, you will receive a tracking number by email (when available).
          </p>

          <h3>Delivery Times</h3>
          <p>
            Delivery times after shipping depend on the carrier and your location. We are not
            responsible for delays caused by the postal service or weather.
          </p>

          <h3>Incorrect Address</h3>
          <p>
            Please double-check your shipping address at checkout. We are not responsible for
            packages sent to an incorrect address provided by the customer.
          </p>
        </section>

        <section className="policy-section" aria-labelledby="returns-heading">
          <h2 id="returns-heading">Returns &amp; Refunds Policy</h2>
          <p>All sales are final.</p>
          <p>Because every piece is handmade and unique, we do not accept returns or exchanges.</p>
          <p>
            If your item arrives damaged due to shipping, please contact us within 3 days of
            delivery with photos of the packaging and the item. We will work with you to make it
            right (replacement or refund at our discretion).
          </p>
          <p>Custom orders are non-refundable once work has begun.</p>
        </section>

        <section className="policy-section" aria-labelledby="privacy-heading">
          <h2 id="privacy-heading">Privacy Policy</h2>
          <p>
            OhSEWDear (“we,” “us,” or “our”) respects your privacy. This policy explains what
            information we collect and how we use it.
          </p>

          <h3>Information We Collect</h3>
          <p>When you place an order or submit the Interest/Idea Form, we collect:</p>
          <ul>
            <li>Full name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Shipping address</li>
            <li>Billing address</li>
            <li>
              Payment information (processed securely by Stripe; we do not store your full card
              details)
            </li>
          </ul>

          <h3>How We Use Your Information</h3>
          <p>We use the information you provide to:</p>
          <ul>
            <li>Process and ship your order</li>
            <li>Communicate with you about your order or custom request</li>
            <li>Respond to questions or issues</li>
            <li>Improve our website and customer experience</li>
          </ul>
          <p>
            We do not sell, rent, or share your personal information with third parties for
            marketing purposes.
          </p>

          <h3>Third-Party Services</h3>
          <p>
            We use Stripe to process payments. Stripe has its own privacy policy governing the data
            they collect.
          </p>
          <p>
            When you submit the Interest/Idea Form, Formspree receives your name, email address,
            optional phone number, and message and delivers them to Sarah. Formspree handles that
            information under its own privacy policy.
          </p>
          <p>
            Our pages load DM Sans and Lora from Google Fonts. Your browser connects to Google to
            fetch the fonts, so Google receives technical request information such as your IP
            address and browser information.
          </p>
          <p>
            Instagram and Facebook open only when you choose one of their links. Those services
            receive the information described in their own privacy policies.
          </p>

          <h3>Website Analytics</h3>
          <p>
            Lovable’s visitor analytics uses no cookies, stores nothing on your device, doesn’t keep
            IP addresses and doesn’t identify you. Lovable collects this data for us.{" "}
            <a href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">
              Lovable’s privacy policy
            </a>{" "}
            explains how it handles it.
          </p>
          <p>
            It records the pages visited, where visitors came from, their country, browser,
            operating system and device type, how long they stay, how fast pages load, errors, and
            which buttons and links they click. Detailed data is kept for 90 days and daily
            summaries for a year.
          </p>
          <p>
            We record clicks and other actions for every visitor, unless your browser sends a Global
            Privacy Control signal.
          </p>
          <p>
            We count basic visit statistics for every visitor: pages visited, time on page, page
            speed and errors. This uses no cookies and doesn’t identify you.
          </p>

          <h3>Hosting Cookie</h3>
          <p>
            Our hosting provider sets one strictly necessary cookie. It makes sure every page you
            load comes from the same version of the site. It holds no information about you and
            expires within 7 days.
          </p>

          <h3>Data Security</h3>
          <p>
            We take reasonable steps to protect your information. However, no method of transmission
            over the internet is 100% secure.
          </p>

          <h3>Your Rights</h3>
          <p>
            You may contact us at any time to request access to, correction of, or deletion of the
            personal information we hold about you (subject to legal requirements related to
            completed orders).
          </p>

          <h3>Changes to This Policy</h3>
          <p>
            We may update this Privacy Policy from time to time. The current version will always be
            posted on this page.
          </p>

          <h3>Contact</h3>
          <p>
            If you have questions about this Privacy Policy, please reach out through the{" "}
            <Link to="/made-to-order/interest-form">Interest/Idea Form</Link>.
          </p>
        </section>
      </div>
    </>
  );
}
