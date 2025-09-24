document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".btn-add");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".product-card");
      const name = card.querySelector("h3").textContent;
      const priceText = card.querySelector("p").textContent.match(/₱(\d+)/);
      const price = priceText ? parseInt(priceText[1]) : 0;
      const img = card.querySelector("img").getAttribute("src");

      let cart = JSON.parse(localStorage.getItem("coffeeBayCart")) || [];

      // Check if already in cart
      const existing = cart.find((item) => item.name === name);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ name, price, img, qty: 1 });
      }

      localStorage.setItem("coffeeBayCart", JSON.stringify(cart));

      // Small confirmation
      btn.textContent = "Added!";
      setTimeout(() => (btn.textContent = "Add to Cart"), 1000);
    });
  });
});
