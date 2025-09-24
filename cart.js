document.addEventListener("DOMContentLoaded", () => {
  const cartContainer = document.getElementById("cartContainer");
  const cartTotalEl = document.getElementById("cartTotal");
  let cart = JSON.parse(localStorage.getItem("coffeeBayCart")) || [];

  function renderCart() {
    cartContainer.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
      cartContainer.innerHTML = "<p>Your cart is empty.</p>";
      cartTotalEl.textContent = "0";
      return;
    }

    cart.forEach((item, index) => {
      total += item.price * item.qty;

      const div = document.createElement("div");
      div.classList.add("cart-item");

      div.innerHTML = `
        <img src="${item.img}" alt="${item.name}">
        <div class="item-info">
          <h4>${item.name}</h4>
          <p>₱${item.price} x ${item.qty}</p>
        </div>
        <button class="remove-btn" data-index="${index}">✖</button>
      `;

      cartContainer.appendChild(div);
    });

    cartTotalEl.textContent = total;
  }

  // Remove an item
  cartContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("remove-btn")) {
      const idx = e.target.dataset.index;
      cart.splice(idx, 1);
      localStorage.setItem("coffeeBayCart", JSON.stringify(cart));
      renderCart();
    }
  });

  document.getElementById("checkoutBtn").addEventListener("click", () => {
    alert("Checkout successful! ☕ Thank you for choosing Coffee Bay.");
    cart = [];
    localStorage.removeItem("coffeeBayCart");
    renderCart();
  });

  renderCart();
});
