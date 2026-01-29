
function renderProducts(data) {
  productGrid.innerHTML = ""; // kosongin dulu

  data.forEach(product => {
    productGrid.innerHTML += `
      <li class="product-card">
        <img src="${product.image}" width="150">
        <h4>${product.name}</h4>
        <p>$${product.price}</p>
      </li>
    `;
  });
}
