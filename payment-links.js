// Stripe payment links for gift vouchers and bundles.
// This is the only place the Stripe URLs live. To change a link,
// replace the URLs below with new payment links from Stripe.
// The site links to /gift-60, /gift-90, /bundle-60 and /bundle-90, which forward here.
window.PAYMENT_LINKS = {
  "gift-60":   "https://buy.stripe.com/3cI4greHR4928JW6wv7bW03",  // 60 min voucher, €70
  "gift-90":   "https://buy.stripe.com/8x2eV56blgVObW8dYX7bW01",  // 90 min voucher, €100
  "bundle-60": "https://buy.stripe.com/00w8wHczJfRKe4g5sr7bW00",  // Bundle 3 x 60 min, €175
  "bundle-90": "https://buy.stripe.com/cNi7sD7fpbBu8JW5sr7bW02"   // Bundle 3 x 90 min, €255
};

(function () {
  var key = document.documentElement.getAttribute("data-payment-link");
  if (!key) return;
  // Stripe shows checkout in the visitor's browser language (German or English).
  // If a link is missing, send the visitor back to the offer on the homepage.
  window.location.replace(window.PAYMENT_LINKS[key] || "/#bundle");
})();
