
// ===================================================
// CART DATA
// ===================================================
let cart = JSON.parse(localStorage.getItem('bluehavenCart')) || [];


// ===================================================
// SAVE CART
// ===================================================
function saveCart() {
  localStorage.setItem('bluehavenCart', JSON.stringify(cart));
}


// ===================================================
// ADD TO CART
// ===================================================
function addToCart(name, price) {
  const existingItem = cart.find(item => item.name === name);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      name: name,
      price: price,
      quantity: 1
    });
  }

  saveCart();

  if (document.getElementById('cart-items')) {
    renderCart();
  }

  updateCartCount();
  showAddedFeedback(name);
}


// ===================================================
// REMOVE FROM CART
// ===================================================
function removeFromCart(name) {
  cart = cart.filter(item => item.name !== name);
  saveCart();

  if (document.getElementById('cart-items')) {
    renderCart();
  }

  updateCartCount();
}


// ===================================================
// RENDER CART
// ===================================================
function renderCart() {
  const cartItemsDiv = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');

  if (!cartItemsDiv || !totalEl) return;

  if (cart.length === 0) {
    cartItemsDiv.innerHTML = '<p class="empty-cart-msg">Your cart is empty.</p>';
    totalEl.textContent = '$0.00';
    return;
  }

  let html = '';
  let total = 0;

  cart.forEach(item => {
    const subtotal = item.price * item.quantity;
    total += subtotal;

    html += `
      <div class="cart-item">
        <div class="cart-item-name">
          ${item.name}
          <span style="color:#aaa; font-size:0.8rem; display:block;">
            x${item.quantity}
          </span>
        </div>
        <span class="cart-item-price">$${subtotal.toFixed(2)}</span>
        <button class="remove-item-btn" onclick="removeFromCart('${item.name}')">✕</button>
      </div>
    `;
  });

  cartItemsDiv.innerHTML = html;
  totalEl.textContent = '$' + total.toFixed(2);
}


// ===================================================
// UPDATE CART COUNT BADGE
// ===================================================
function updateCartCount() {
  const countEl = document.getElementById('cart-count');
  if (!countEl) return;

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  countEl.textContent = totalItems;
  countEl.style.display = totalItems === 0 ? 'none' : 'flex';
}


// ===================================================
// TOGGLE CART SIDEBAR
// ===================================================
function toggleCart() {
  const sidebar = document.getElementById('cart-sidebar');
  const overlay = document.getElementById('cart-overlay');

  if (!sidebar || !overlay) return;

  sidebar.classList.toggle('open');
  overlay.classList.toggle('show');
}


// ===================================================
// SEARCH MENU
// ===================================================
function searchMenu() {
  const query = document.getElementById('search-input').value.toLowerCase().trim();
  const allCards = document.querySelectorAll('.product-card');
  const sections = document.querySelectorAll('.menu-section');

  allCards.forEach(card => {
    const itemName = card.getAttribute('data-name');
    if (!itemName) return;

    if (itemName.includes(query)) {
      card.style.display = '';
      card.classList.remove('hidden');
    } else {
      card.style.display = 'none';
      card.classList.add('hidden');
    }
  });

  sections.forEach(section => {
    const oldMsg = section.querySelector('.no-results');
    if (oldMsg) oldMsg.remove();

    const visibleCards = section.querySelectorAll('.product-card:not(.hidden)');

    if (visibleCards.length === 0 && query !== '') {
      const grid = section.querySelector('.cards-grid');
      if (grid) {
        const msg = document.createElement('p');
        msg.className = 'no-results';
        msg.textContent = 'No items match your search.';
        grid.appendChild(msg);
      }
    }
  });
}


// ===================================================
// BUTTON FEEDBACK ANIMATION
// ===================================================
function showAddedFeedback(name) {
  const buttons = document.querySelectorAll('.add-to-cart-btn');

  buttons.forEach(btn => {
    const onclickAttr = btn.getAttribute('onclick');
    if (onclickAttr && onclickAttr.includes(name)) {
      const original = btn.textContent;
      btn.textContent = 'Added! ✓';
      btn.style.backgroundColor = '#27ae60';

      setTimeout(() => {
        btn.textContent = original;
        btn.style.backgroundColor = '';
      }, 1200);
    }
  });
}


// ===================================================
// GO TO ORDER PAGE
// ===================================================
function goToOrder() {
  if (cart.length === 0) {
    alert('Your cart is empty! Please add items before ordering.');
    return;
  }
  window.location.href = 'order.html';
}


// ===================================================
// PAGE LOAD
// ===================================================
document.addEventListener('DOMContentLoaded', function () {
  if (document.getElementById('cart-items')) {
    renderCart();
  }
  updateCartCount();
});


// ===================================================
// FEEDBACK — Star Rating
// ===================================================
document.addEventListener('DOMContentLoaded', () => {
  const stars = document.querySelectorAll('.star');
  const ratingInput = document.getElementById('ratingValue');

  if (stars.length === 0) return;

  stars.forEach(star => {
    star.addEventListener('click', function () {
      const rating = this.getAttribute('data-value');
      ratingInput.value = rating;
      stars.forEach(s => s.classList.remove('selected'));
      this.classList.add('selected');
    });

    star.addEventListener('mouseover', function () {
      stars.forEach(s => s.classList.remove('hovered'));
      this.classList.add('hovered');
    });

    star.addEventListener('mouseout', function () {
      stars.forEach(s => s.classList.remove('hovered'));
    });
  });
});


// ===================================================
// FEEDBACK — Submit
// ===================================================
function submitFeedback(event) {
  event.preventDefault();

  const fullName     = document.getElementById('fullName').value.trim();
  const feedbackType = document.getElementById('feedbackType').value;

  let typeLabel = '';
  if (feedbackType === 'suggestion')     typeLabel = 'suggestion';
  else if (feedbackType === 'complaint') typeLabel = 'complaint';
  else                                   typeLabel = 'review';

  document.getElementById('resUser').innerText = fullName;
  document.getElementById('resType').innerText = typeLabel;

  document.getElementById('feedbackForm').classList.add('hidden');
  document.getElementById('successMessage').classList.remove('hidden');
}


// ===================================================
// FEEDBACK — Reset
// ===================================================
function resetForm() {
  document.getElementById('feedbackForm').reset();

  document.querySelectorAll('.star').forEach(s => {
    s.classList.remove('selected');
    s.classList.remove('hovered');
  });

  document.getElementById('ratingValue').value = '0';

  document.getElementById('feedbackForm').classList.remove('hidden');
  document.getElementById('successMessage').classList.add('hidden');
}