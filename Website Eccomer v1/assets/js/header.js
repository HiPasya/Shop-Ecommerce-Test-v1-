function eventHeader() {
  // --- ELEMENT SELECTOR ---
const hamburger = document.getElementById("hamburger");
const hamburgermenu = document.getElementById("hamburger-item");
const cartBtn = document.getElementById("cart");
const cartMenu = document.getElementById("cart-sidebar");
const overlayCart = document.getElementById("cart-overlay");
const cartCloseBtn = document.getElementById("close-button");
const cartCloseContinue = document.getElementById("cart-countinue");
const cartCheckOutBtn = document.getElementById("cart-checkou-button");

const loginBtn = document.getElementById("login-button");
const profile = document.getElementById("profile");
const logoutmenu = document.getElementById("logout-menu");

// --- INTERAKSI CART & MENU ---
if (cartCheckOutBtn) {
  cartCheckOutBtn.addEventListener("click", () => window.location.href = "cart.html");
}

hamburger.addEventListener("click", () => hamburgermenu.classList.toggle("active"));

const toggleCart = () => {
  cartMenu.classList.toggle("active");
  overlayCart.classList.toggle("active");
  if (cartMenu.classList.contains("active")) {
    renderHeaderCart(); // Render ulang saat dibuka
  }
};

const closeCart = () => {
  cartMenu.classList.remove("active");
  overlayCart.classList.remove("active");
};

cartBtn.addEventListener("click", toggleCart);
cartCloseBtn.addEventListener("click", closeCart);
overlayCart.addEventListener("click", closeCart);
cartCloseContinue.addEventListener("click", closeCart);

// --- STATUS LOGIN DI HEADER ---
const inLogin = localStorage.getItem("isLogin");

if (inLogin === "true") {
  loginBtn.classList.remove("active");
  profile.classList.add("active");
  
  profile.addEventListener("click", function () {
    logoutmenu.classList.toggle("active");
  });
} else {
  if (loginBtn) loginBtn.classList.add("active");
}
// --- LOGOUT ---
if (logoutmenu) {
  logoutmenu.onclick = function () {
    localStorage.setItem("isLogin", "false");
    localStorage.removeItem("loginUser"); // Opsional: hapus user yang sedang login
    
    // Reset UI
    loginBtn.classList.add("active");
    profile.classList.remove("active");
    logoutmenu.classList.remove("active");
    
    // Opsional: Refresh halaman agar status benar-benar bersih
    // window.location.reload(); 
  };
}
}
function renderHeaderCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartList = document.getElementById("cartList");

  if (!cartList) return;

  cartList.innerHTML = "";

  if (cart.length === 0) {
    cartList.innerHTML = "<p>Cart is empty</p>";
    return;
  }

  cart.forEach(item => {
    cartList.innerHTML += `
      <li class="cart-item">
        <img src="${item.image}" width="50">
        <div>
          <p>${item.name}</p>
          <small>${item.qty} x $${item.price}</small>
        </div>
      </li>
    `;
  });
}
// Pastikan kode ini berjalan setelah DOM siap
document.addEventListener("DOMContentLoaded", () => {
  eventHeader();
  eventSearch();
});

function eventSearch() {

  const searchInput = document.getElementById("search-item");
  const searchResult = document.getElementById("search-result");

  if (!searchInput || !searchResult) return;

  searchInput.addEventListener("input", () => {
    const keyword = searchInput.value.trim().toLowerCase();

    if (!keyword) {
      searchResult.style.display = "none";
      searchResult.innerHTML = "";
      return;
    }

    // Pastikan products ada
    if (typeof products === "undefined") {
      console.warn("products belum dimuat");
      return;
    }

    const results = products.filter(p =>
      p.name.toLowerCase().includes(keyword)
    );

    renderSearchResults(results, searchResult);
  });
}


function renderSearchResults(results, container) {

  container.innerHTML = "";

  if (results.length === 0) {
    container.innerHTML = "<p style='padding:10px'>No product found</p>";
  } else {

    results.forEach(item => {
      container.innerHTML += `
        <div class="search-item-card" onclick="goToProduct(${item.id})">
          <img src="${item.image}">
          <span>${item.name}</span>
        </div>
      `;
    });

  }

  container.style.display = "block";
}
function goToProduct(id) {
  window.location.href = `product.html?id=${id}`;
}
