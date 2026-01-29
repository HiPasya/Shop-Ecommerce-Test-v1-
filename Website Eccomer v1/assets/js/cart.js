const cartList = document.getElementById("cartList");
const totalBox = document.getElementById("cartTotal");

function renderCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cartList.innerHTML = "";

  if (cart.length === 0) {
    cartList.innerHTML = "<p>Cart is empty</p>";
    totalBox.innerText = "$0";
    return;
  }

  let total = 0;

  cart.forEach((item, index) => {

    const subtotal = item.price * item.qty;
    total += subtotal;

    cartList.innerHTML += `
      <div class="cart-item">
        <img src="${item.image}" width="80">

        <div class="cart-info">
          <h4>${item.name}</h4>
          <p>Size: ${item.size}</p>
          <p>$${item.price}</p>

          <div class="qty-control">
            <button onclick="decreaseQty(${index})">-</button>
            <span>${item.qty}</span>
            <button onclick="increaseQty(${index})">+</button>
          </div>

          <p>Subtotal: $${subtotal}</p>

          <button onclick="removeItem(${index})">❌ Remove</button>
        </div>
      </div>
    `;
  });

  totalBox.innerText = "$" + total;
}

function increaseQty(index) {
  let cart = JSON.parse(localStorage.getItem("cart"));
  cart[index].qty++;
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
  updateCartBadge(); // 🔥 TAMBAH INI
}

function decreaseQty(index) {
  let cart = JSON.parse(localStorage.getItem("cart"));

  if (cart[index].qty > 1) {
    cart[index].qty--;
  } else {
    cart.splice(index, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
  updateCartBadge(); // 🔥 TAMBAH INI
}

function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart"));
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
  updateCartBadge(); // 🔥 TAMBAH INI
}


renderCart();
updateCartBadge();
