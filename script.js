// === Search Products ===
function searchProducts() {
  const input = document.getElementById('search').value.toLowerCase();
  const items = document.querySelectorAll('.product');
  items.forEach(item => {
    const name = item.querySelector('h3').textContent.toLowerCase();
    item.style.display = name.includes(input) ? '' : 'none';
  });
}

// === Add to Cart ===
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(name, price) {
  const product = cart.find(p => p.name === name);
  if (product) {
    product.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`${name} added to cart!`);
}

// === Render Cart Summary ===
function renderCart() {
  const container = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');
  const stored = JSON.parse(localStorage.getItem('cart')) || [];
  let total = 0;
  container.innerHTML = '';

  stored.forEach(item => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `<span>${item.name} x${item.qty}</span><span>₱${item.price * item.qty}</span>`;
    container.appendChild(div);
    total += item.price * item.qty;
  });

  totalEl.textContent = `Total: ₱${total}`;
}

// === Star Rating ===
function initRating() {
  document.querySelectorAll('.rating').forEach(rating => {
    const stars = rating.querySelectorAll('span');
    stars.forEach((star, i) => {
      star.addEventListener('click', () => {
        stars.forEach((s, idx) => s.classList.toggle('active', idx <= i));
      });
    });
  });
}

// === Initialize Features ===
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('cart-items')) renderCart();
  if (document.querySelector('.rating')) initRating();
});

function searchProducts() {
  const query = document.getElementById('search').value.toLowerCase();
  const items = document.querySelectorAll('.product');
  items.forEach(item => {
    const name = item.querySelector('h3')?.textContent.toLowerCase();
    item.style.display = name && name.includes(query) ? '' : 'none';
  });
}
