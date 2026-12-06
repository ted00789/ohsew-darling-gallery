import { describe, expect, it } from "vitest";
import { storePolicies } from "@/lib/policies";

describe("Store policies", () => {
  it("charges a flat $8 shipping rate on every order", () => {
    expect(storePolicies.shipping.flatRateUsd).toBe(8);
  });

  it("ships within 1–3 business days after payment", () => {
    expect(storePolicies.shipping.dispatchBusinessDaysMin).toBe(1);
    expect(storePolicies.shipping.dispatchBusinessDaysMax).toBe(3);
  });

  it("ships within the United States and requires contact before international orders", () => {
    expect(storePolicies.shipping.unitedStatesOnly).toBe(true);
    expect(storePolicies.shipping.internationalRequiresContactBeforeOrdering).toBe(true);
  });

  it("uses USD and Stripe for payment", () => {
    expect(storePolicies.paymentCurrency).toBe("USD");
    expect(storePolicies.paymentProcessor).toBe("Stripe");
  });

  it("fully refunds orders cancelled by the store", () => {
    expect(storePolicies.cancelledOrderRefund).toBe("full");
  });

  it("makes all sales final with no returns or exchanges", () => {
    expect(storePolicies.returns.allSalesFinal).toBe(true);
    expect(storePolicies.returns.acceptsReturns).toBe(false);
    expect(storePolicies.returns.acceptsExchanges).toBe(false);
  });

  it("allows 3 days to report shipping damage", () => {
    expect(storePolicies.returns.shippingDamageReportDays).toBe(3);
  });

  it("makes custom orders non-refundable once work has begun", () => {
    expect(storePolicies.returns.customOrdersNonRefundableAfterWorkBegins).toBe(true);
  });
});
