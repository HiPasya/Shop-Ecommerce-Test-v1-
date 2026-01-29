// Load partials
fetch("header.html")
  .then(res => res.text())
  .then(header => {
    document.getElementById("header-container").innerHTML = header;
    eventHeader();

    updateCartBadge(); // 🔥 PANGGIL DI SINI (PENTING)
  });


fetch("footer.html")
  .then(res => res.text())
  .then(footer => {
    document.getElementById("footer-countainer").innerHTML = footer;
  });

fetch("promotion.html")
  .then(res => res.text())
  .then(sloganOne => {
    document.getElementById("info-bar").innerHTML = sloganOne;
  });

// Render products
document.addEventListener("DOMContentLoaded", () => {
 const hotGrid = document.getElementById("hotGrid");
  const allGrid = document.getElementById("allGrid");

  // copy lalu acak
  const shuffledProducts = [...products]; 
  shuffledProducts.sort(() => Math.random() - 0.5);

  // ambil yang hot
  const hotProducts = shuffledProducts.filter(p => p.isHot === true);

  renderProducts(hotProducts, hotGrid);       // 🔥 Hot
  renderProducts(shuffledProducts, allGrid); // 🛒 All
});
fetch("category.html")
  .then(res => res.text())
  .then(category => {
    document.getElementById("category-countainer").innerHTML = category;

    // 🔥 BARU AMBIL CATEGORY BUTTON
    const categoryButtons = document.querySelectorAll(".category-item");

    categoryButtons.forEach(button => {
      button.addEventListener("click", () => {
        const category = button.id;

        if (category === "all") {
          renderProducts(products, allGrid);
        } else {
          const filteredProducts = products.filter(
            product => product.category === category
          );
          renderProducts(filteredProducts, allGrid);
        }
      });
    });
  });
function updateCartBadge() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  let totalQty = 0;

  cart.forEach(item => {
    totalQty += item.qty;
  });

  const cartCount = document.getElementById("cartCount");

  if (cartCount) {
    cartCount.textContent = totalQty;

    // sembunyikan kalau kosong
    if (totalQty === 0) {
      cartCount.style.display = "none";
    } else {
      cartCount.style.display = "block";
    }
  }
}

// jalan pas load
updateCartBadge();
