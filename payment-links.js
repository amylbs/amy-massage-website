// Stripe payment links for gift vouchers and bundles.
// This is the only place the Stripe URLs live. To switch from test to live,
// replace the URLs below with the live payment links from Stripe.
// The site links to /gift-60, /gift-90, /bundle-60 and /bundle-90, which forward here.
window.PAYMENT_LINKS = {
  "gift-60":   "https://buy.stripe.com/test_aFa4grcENga52aT3ME8so00",  // 60 min voucher, €70
  "gift-90":   "https://buy.stripe.com/test_eVq9ALcENcXT7vd3ME8so01",  // 90 min voucher, €100
  "bundle-60": "https://buy.stripe.com/test_28EfZ9eMVf619Dl2IA8so02",  // Bundle 3 x 60 min, €180
  "bundle-90": ""                                                       // Bundle 3 x 90 min, €260 (Stripe link still to come)
};

(function () {
  var key = document.documentElement.getAttribute("data-payment-link");
  if (!key) return;
  // Stripe shows checkout in the visitor's browser language (German or English).
  // If a link is missing, send the visitor back to the offer on the homepage.
  window.location.replace(window.PAYMENT_LINKS[key] || "/#bundle");
})();
