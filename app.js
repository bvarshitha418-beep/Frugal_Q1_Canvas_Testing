import "./style.css";
const status = document.querySelector("#catalog-status");
const productList = document.querySelector("#product-list");
const cartItems = document.querySelector("#cart-items");
const cartCount = document.querySelector("#cart-count");
const canvas = document.querySelector("#status-canvas");
const ctx = canvas.getContext("2d");

const products = [
  { id: "p-101", name: "Notebook", price: 80 },
  { id: "p-102", name: "Pen set", price: 45 },
  { id: "p-103", name: "Water bottle", price: 160 }
];

let cart = [];
let requestSequence = 0;

function drawCanvas(message) {
  // Clear the previous frame before drawing: prevents visual state accumulation.
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#e8f0fe";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#173b70";
  ctx.font = "16px sans-serif";
  ctx.fillText(message, 16, 52);
}

function renderCart() {
  cartItems.replaceChildren();
  for (const item of cart) {
    const li = document.createElement("li");
    li.dataset.testid = `cart-item-${item.id}`;
    li.textContent = `${item.name} — ₹${item.price}`;
    cartItems.append(li);
  }
  cartCount.textContent = String(cart.length);
}

function renderProducts(items) {
  productList.replaceChildren();
  for (const product of items) {
    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.productId = product.id;

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.textContent = `₹${product.price}`;

    const add = document.createElement("button");
    add.type = "button";
    add.dataset-testid = `add-${product.id}`;
    add.textContent = "Add to cart";
    add.addEventListener("click", () => {
      cart = [...cart, product];
      renderCart();
      drawCanvas(`Cart updated: ${cart.length} item(s)`);
    });

    card.append(name, price, add);
    productList.append(card);
  }
}

async function loadProducts() {
  const requestId = ++requestSequence;
  status.textContent = "Loading products…";
  productList.replaceChildren();
  drawCanvas("Loading catalog…");

  try {
    // A real application would call /api/products. This local mock preserves
    // asynchronous behavior so the race-condition test can exercise it.
    const response = await new Promise((resolve) => {
      window.setTimeout(() => resolve({ ok: true, json: async () => products }), 350);
    });
    if (!response.ok) throw new Error("Product request failed");
    const data = await response.json();

    // Ignore stale responses if a newer request has started.
    if (requestId !== requestSequence) return;

    renderProducts(data);
    status.textContent = `${data.length} products loaded`;
    drawCanvas("Catalog ready");
  } catch (error) {
    if (requestId !== requestSequence) return;
    status.textContent = "Unable to load products";
    drawCanvas("Catalog error");
  }
}

window.addEventListener("resize", () => drawCanvas("Catalog view resized"));
loadProducts();