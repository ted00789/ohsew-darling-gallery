// Customer-facing store rules shared by the Policies page and its tests.
export const storePolicies = {
  paymentCurrency: "USD",
  paymentProcessor: "Stripe",
  cancelledOrderRefund: "full",
  shipping: {
    flatRateUsd: 8,
    dispatchBusinessDaysMin: 1,
    dispatchBusinessDaysMax: 3,
    unitedStatesOnly: true,
    internationalRequiresContactBeforeOrdering: true,
  },
  returns: {
    allSalesFinal: true,
    acceptsReturns: false,
    acceptsExchanges: false,
    shippingDamageReportDays: 3,
    customOrdersNonRefundableAfterWorkBegins: true,
  },
} as const;
