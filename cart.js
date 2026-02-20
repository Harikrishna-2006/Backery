let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(name, price) {
  let existing = cart.find(item => item.name === name);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ name, price, quantity: 1 });
  }
  saveCart();
  updateCartUI();
}

function increaseQty(index) {
  cart[index].quantity++;
  saveCart();
  updateCartUI();
}

function decreaseQty(index) {
  if (cart[index].quantity > 1) {
    cart[index].quantity--;
  } else {
    cart.splice(index, 1);
  }
  saveCart();
  updateCartUI();
}

function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartUI();
}

function placeOrder() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert("🎉 Order Placed Successfully!");
  cart = [];
  saveCart();
  updateCartUI();
}

function updateCartUI() {
  let cartCount = document.getElementById("cart-count");
  let cartItems = document.getElementById("cart-items");
  let cartTotal = document.getElementById("cart-total");

  if (cartCount) {
    let totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.innerText = totalItems;
  }

  if (!cartItems) return;

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    let subtotal = item.price * item.quantity;
    total += subtotal;

    cartItems.innerHTML += `
      <div class="card mb-3 p-3 shadow-sm">
        <h6>${item.name}</h6>
        <p>₹${item.price} x ${item.quantity} = ₹${subtotal}</p>
        <div class="d-flex justify-content-between">
          <div>
            <button class="btn btn-sm btn-secondary" onclick="decreaseQty(${index})">-</button>
            <button class="btn btn-sm btn-secondary" onclick="increaseQty(${index})">+</button>
          </div>
          <button class="btn btn-sm btn-danger" onclick="removeItem(${index})">Remove</button>
        </div>
      </div>
    `;
  });

  if (cartTotal) cartTotal.innerText = total;
}

document.addEventListener("DOMContentLoaded", updateCartUI);