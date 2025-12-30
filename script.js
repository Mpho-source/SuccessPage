document.addEventListener("DOMContentLoaded", () => {
  // 1. MOBILE MENU LOGIC
  const menuIcon = document.getElementById("menuIcon");
  const navLinks = document.getElementById("navLinks");

  if (menuIcon && navLinks) {
    menuIcon.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      // Change icon to 'X' when open
      menuIcon.innerHTML = navLinks.classList.contains("active") ? "&#10005;" : "&#9776;";
    });

    // Close menu when a link is clicked
    document.querySelectorAll(".nav-links a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuIcon.innerHTML = "&#9776;";
      });
    });
  }

  // 2. SHOPPING CART LOGIC (Using LocalStorage so it saves across pages)
  let cart = JSON.parse(localStorage.getItem('charcoal_cart')) || [];

  const updateCartUI = () => {
    const cartDisplay = document.getElementById('cart-display');
    const hiddenInput = document.getElementById('hiddenCartInput');
    const hiddenTotal = document.getElementById('hiddenTotalInput');
    const submitBtn = document.getElementById('submitBtn');
    const cartCount = document.getElementById('cart-count'); // If you add a counter to nav

    if (cartCount) cartCount.innerText = cart.length;
    if (!cartDisplay) return; // Exit if not on a page with a cart display

    if (cart.length === 0) {
      cartDisplay.innerHTML = "<p style='color: #666;'>Your cart is empty.</p>";
      if (submitBtn) submitBtn.disabled = true;
      return;
    }

    // Generate list of items
    let html = cart.map((item, index) => `
      <div style="display:flex; justify-content:space-between; padding:10px 0; border-bottom:1px solid #222;">
        <span>${item.name}</span>
        <span>R${item.price} <button onclick="removeItem(${index})" style="color:red; background:none; border:none; cursor:pointer; font-weight:bold; margin-left:10px;">X</button></span>
      </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartDisplay.innerHTML = html + `<p style="margin-top:20px; font-weight:900; color:#f5c77a; font-size:1.2rem;">TOTAL: R${total}</p>`;

    // Update hidden inputs for Formspree
    if (hiddenInput) hiddenInput.value = cart.map(item => item.name).join(', ');
    if (hiddenTotal) hiddenTotal.value = `R${total}`;
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerText = `Submit Order (R${total})`;
    }
  };

  // Add to Cart Buttons
  document.querySelectorAll('.add-to-cart-btn').forEach(button => {
    button.addEventListener('click', () => {
      const name = button.getAttribute('data-name');
      const price = parseInt(button.getAttribute('data-price'));
      
      cart.push({ name, price });
      localStorage.setItem('charcoal_cart', JSON.stringify(cart));
      updateCartUI();

      // Button visual feedback
      const originalText = button.innerText;
      button.innerText = "Added!";
      button.style.background = "#f5c77a";
      button.style.color = "#000";
      setTimeout(() => {
        button.innerText = originalText;
        button.style.background = "transparent";
        button.style.color = "#f5c77a";
      }, 1000);
    });
  });

  // Global Remove Function
  window.removeItem = (index) => {
    cart.splice(index, 1);
    localStorage.setItem('charcoal_cart', JSON.stringify(cart));
    updateCartUI();
  };

  // 3. CATEGORY FILTER LOGIC (For shop.html)
  const filterButtons = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      productCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = "block";
          setTimeout(() => { card.style.opacity = "1"; }, 10);
        } else {
          card.style.opacity = "0";
          card.style.display = "none";
        }
      });
    });
  });

  // 4. GALLERY SLIDER (For index.html)
  const track = document.querySelector(".gallery-track");
  if (track) {
    const gap = 30;
    let isAnimating = false;

    function getSlideWidth() {
      const slide = track.children[0];
      return slide ? slide.offsetWidth + gap : 0;
    }

    function slideNext() {
      if (isAnimating) return;
      isAnimating = true;
      const slideWidth = getSlideWidth();
      track.style.transition = "transform 0.9s ease-in-out";
      track.style.transform = `translateX(-${slideWidth}px)`;

      track.addEventListener("transitionend", () => {
        track.appendChild(track.children[0]);
        track.style.transition = "none";
        track.style.transform = "translateX(0)";
        isAnimating = false;
      }, { once: true });
    }
    setInterval(slideNext, 3200);
  }

  // Initial UI Update
  updateCartUI();
});