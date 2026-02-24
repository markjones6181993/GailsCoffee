const cartItemsEl = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
const checkoutForm = document.getElementById("checkout-form");
const orderMessage = document.getElementById("order-message");
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function getCart() {
  return JSON.parse(localStorage.getItem("cart") || "[]");
}

function renderCart() {
  const cart = getCart();

  if (!cartItemsEl || !cartTotalEl) {
    return;
  }

  if (cart.length === 0) {
    cartItemsEl.innerHTML = "<p>Your cart is empty. Visit the products page to add items.</p>";
    cartTotalEl.textContent = currency.format(0);
    return;
  }

  cartItemsEl.innerHTML = "";
  let total = 0;

  cart.forEach((item) => {
    total += item.price;
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `<span>${item.name}</span><strong>${currency.format(item.price)}</strong>`;
    cartItemsEl.appendChild(row);
  });

  cartTotalEl.textContent = currency.format(total);
}

if (checkoutForm) {
  checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    localStorage.removeItem("cart");
    renderCart();
    orderMessage.textContent = "Thanks! Your order is placed and will be ready at pickup time.";
    checkoutForm.reset();
  });
}

renderCart();
