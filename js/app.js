let allProducts = [];

async function loadProducts() {
  const data = await getData('/products');
  allProducts = data;

  displayProducts(data);
  updateCartCount();
}

function displayProducts(products) {
  const container = document.getElementById('products');
  container.innerHTML = '';

  products.forEach((p) => {
    container.innerHTML += `
            <div class="card">
                <img src="${p.image || 'https://via.placeholder.com/200'}">
                <h3>${p.name}</h3>
                <p>₱${p.price}</p>
                <button onclick="addToCart(${p.id}, '${p.name}', ${p.price})">
                    Add to Cart
                </button>
            </div>
        `;
  });
}

function searchProduct() {
  const keyword = document.getElementById('search').value.toLowerCase();

  const filtered = allProducts.filter((p) =>
    p.name.toLowerCase().includes(keyword)
  );

  displayProducts(filtered);
}

function addToCart(id, name, price) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  cart.push({ id, name, price });

  localStorage.setItem('cart', JSON.stringify(cart));

  updateCartCount();
  alert('Added to cart!');
}

function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  document.getElementById('cartCount').innerText = cart.length;
}

loadProducts();
