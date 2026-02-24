const products = [
  { id: "drip", name: "House Drip Coffee", price: 3.5, description: "Classic medium roast" },
  { id: "americano", name: "Americano", price: 4.0, description: "Espresso with hot water" },
  { id: "espresso", name: "Double Espresso", price: 3.75, description: "Bold and concentrated" },
  { id: "cappuccino", name: "Cappuccino", price: 4.75, description: "Espresso, steamed milk, foam" },
  { id: "latte", name: "Vanilla Latte", price: 5.25, description: "Smooth espresso + milk" },
  { id: "mocha", name: "Mocha", price: 5.75, description: "Chocolate and espresso" },
  { id: "coldbrew", name: "Cold Brew", price: 4.5, description: "Slow-steeped and refreshing" },
  { id: "icedlatte", name: "Iced Latte", price: 5.0, description: "Chilled espresso and milk" },
  { id: "macchiato", name: "Caramel Macchiato", price: 5.5, description: "Layered espresso, milk, caramel" },
  { id: "frappe", name: "Coffee Frappe", price: 5.95, description: "Blended iced coffee treat" },
];

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const productGrid = document.getElementById("product-grid");

function getCart() {
  return JSON.parse(localStorage.getItem("cart") || "[]");
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(product) {
  const cart = getCart();
  cart.push(product);
  saveCart(cart);
}

if (productGrid) {
  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "card stack";
    card.innerHTML = `
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <p><strong>${currency.format(product.price)}</strong></p>
      <button class="button" type="button">Add to Cart</button>
    `;

    card.querySelector("button").addEventListener("click", () => {
      addToCart(product);
      card.querySelector("button").textContent = "Added ✓";
      setTimeout(() => (card.querySelector("button").textContent = "Add to Cart"), 900);
    });

    productGrid.appendChild(card);
  });
}
