const params = new URLSearchParams(window.location.search);
const id = params.get("id");

let selectedProduct; // ✅ BIKIN DI LUAR

if (!id) {
  console.error("No product id in URL");
} else {
  selectedProduct = products.find(p => p.id == id);

  if (!selectedProduct) {
    console.error("Product not found");
  } else {
    const detail = document.getElementById("product-detail-countainer");

    detail.innerHTML = `
      <div class="product-container">
        <div class="product-image-section">
          <img src="${selectedProduct.image}" alt="${selectedProduct.name}">
        </div>

        <div class="product-info-section">
          <h1 class="product-title">${selectedProduct.name}</h1>

          <div class="product-price-tag">
            <span class="currency">$</span>
            <span class="price-value">${selectedProduct.price}</span>
          </div>

          <hr class="divider">

          <div class="product-selection">
            <p class="label">Pilih Ukuran:</p>
            <div class="size-badge">${selectedProduct.size}</div>
          </div>

          <div class="product-actions">
            <button class="btn-secondary" id="addToCartBtn">Add to Cart</button>
            <button class="btn-primary">Buy Now</button>
          </div>
        </div>
      </div>
    `;

    // ✅ BARU AMBIL TOMBOL SETELAH HTML ADA
    const addToCartBtn = document.getElementById("addToCartBtn");

    addToCartBtn.addEventListener("click", () => {
      const isLogin = localStorage.getItem("isLogin");

  // ❌ Kalau belum login
  if (isLogin !== "true") {
    alert("Please login first to add product to cart 🔒");
    return;
  }
      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      const item = {
        id: selectedProduct.id,
        name: selectedProduct.name,
        price: selectedProduct.price,
        image: selectedProduct.image,
        size: "XL",
        qty: 1
      };

      const existingItem = cart.find(
        p => p.id === item.id && p.size === item.size
      );

      if (existingItem) {
        existingItem.qty += 1;
      } else {
        cart.push(item);
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartBadge();
      alert("Product added to cart 🛒");
    });
  }
}
window.removeFromCart = function(id, size) {
  console.log("berhasi;")
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart = cart.filter(item => !(item.id === id && item.size === size));

  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
};
