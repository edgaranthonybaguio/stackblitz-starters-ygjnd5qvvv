const container = document.getElementById('cartItems');

function loadCart() {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  container.innerHTML = '';
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    container.innerHTML += `
            <div class="card">
                <h3>${item.name}</h3>
                <p>₱${item.price}</p>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
  });

  container.innerHTML += `<h2>Total: ₱${total}</h2>`;
}

function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  cart.splice(index, 1);

  localStorage.setItem('cart', JSON.stringify(cart));
  loadCart();
}

async function checkout() {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  for (let item of cart) {
    await postData('/orders', {
      product_id: item.id,
      quantity: 1,
    });
  }

  localStorage.removeItem('cart');
  alert('Order placed!');
  loadCart();
}

loadCart();
