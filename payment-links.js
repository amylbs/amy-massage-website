// Stripe payment links for gift vouchers and packages.
// This is the only place the Stripe URLs live. To switch from test to live,
// replace the three URLs below with the live payment links from Stripe.
// The site links to /gift-60, /gift-90 and /package, which forward here.
window.PAYMENT_LINKS = {
  "gift-60": "https://buy.stripe.com/test_aFa4grcENga52aT3ME8so00",  // 60 min voucher, €70
  "gift-90": "https://buy.stripe.com/test_eVq9ALcENcXT7vd3ME8so01",  // 90 min voucher, €100
  "package": "https://buy.stripe.com/test_28EfZ9eMVf619Dl2IA8so02"   // 3 x 60 min package, €180
};

(function () {
  var key = document.documentElement.getAttribute("data-payment-link");
  var url = key && window.PAYMENT_LINKS[key];
  if (!url) return;
  // Stripe shows checkout in the visitor's browser language (German or English).
  window.location.replace(url);
})();
