NatureStore website guide

Folder structure:

NatureStore/
  index.html
  shop.html
  product.html
  about.html
  contact.html
  css/
    style.css
  js/
    script.js
  images/
  assets/

How to edit your products:

1. Open js/script.js.
2. Change orderSiteUrl to your real order website.
   Example:
   const orderSiteUrl = "https://your-order-site.com";
3. In the products list, change:
   - name
   - price
   - image
   - description
4. To use your own image files, put them in images/ and change image like this:
   image: "images/product1.jpg"

Important pages:

- index.html: home page
- shop.html: all products
- product.html: product detail page
- about.html: business story
- contact.html: email, WhatsApp, and contact form
- css/style.css: design, colors, spacing, mobile layout
- js/script.js: product list and order link

How ordering works:

This website does not process payment by itself. It sends customers to your real ordering website.
You can use:

- Shopify product page
- WooCommerce checkout
- Gumroad product link
- Google Form
- WhatsApp order link
- Any copied HTML order page you already have

How to add ads later:

1. Build and publish your website first.
2. Add original product content, contact page, privacy policy, and enough useful pages.
3. Apply for an ad network such as Google AdSense.
4. After approval, paste the ad code into the ad-banner sections in index.html, shop.html, and product.html.
5. Never click your own ads and never ask visitors to click ads.

Recommended next files to add before applying for ads:

- privacy.html
- terms.html
- shipping.html
- returns.html
