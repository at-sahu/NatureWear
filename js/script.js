const orderSiteUrl = "https://example.com/order";

const products = [
  {
    name: "Natural Care Kit",
    price: "$29.99",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=80",
    description: "A premium kit for daily care, made for a clean and natural routine.",
    featured: true
  },
  {
    name: "Organic Wellness Pack",
    price: "$34.99",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=80",
    description: "A polished product bundle for customers who want simple wellness products.",
    featured: true
  },
  {
    name: "Fresh Home Bundle",
    price: "$24.99",
    image: "https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=900&q=80",
    description: "A starter set that looks great in ads, social posts, and product pages.",
    featured: true
  },
  {
    name: "Glow Essentials",
    price: "$19.99",
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=900&q=80",
    description: "Use this as a sample item and replace it with your real product.",
    featured: false
  },
  {
    name: "Daily Gift Set",
    price: "$39.99",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    description: "A clean product card for a special offer or gift bundle.",
    featured: false
  },
  {
    name: "Premium Starter Box",
    price: "$49.99",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=900&q=80",
    description: "A higher-price item you can promote with stronger photos and copy.",
    featured: false
  }
];

function productCard(product) {
  return `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}">
      <div class="product-card-body">
        <h3>${product.name}</h3>
        <p class="price">${product.price}</p>
        <p>${product.description}</p>
        <div class="card-actions">
          <a class="button primary" href="product.html">View Details</a>
          <a class="button secondary" href="${orderSiteUrl}" target="_blank" rel="noopener">Order</a>
        </div>
      </div>
    </article>
  `;
}

document.querySelectorAll("[data-product-list]").forEach((container) => {
  const mode = container.dataset.productList;
  const visibleProducts = mode === "featured" ? products.filter((item) => item.featured) : products;
  container.innerHTML = visibleProducts.map(productCard).join("");
});

document.querySelectorAll("[data-order-link]").forEach((link) => {
  link.href = orderSiteUrl;
});
