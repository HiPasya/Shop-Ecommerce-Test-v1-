const hotGrid = document.getElementById("hotGrid");
const allGrid = document.getElementById("allGrid");
const detail = document.getElementById("product-detail-countainer");


function renderProducts(list, target) {
  target.innerHTML = "";

  list.forEach(product => {
    target.innerHTML += `
      <li id="product-card" class="product-card">
        <a href="product.html?id=${product.id}">
          <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
          </div>
          <div class="product-info">
            <h3>${product.name}</h3>
            <span class="price">${product.price}</span>
          </div>
        </a>
      </li>
    `;
  });
}

