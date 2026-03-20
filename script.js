/* TradeNova Professional Script
   Features: Dark Mode, Cart Management, Form Validation, Order Modal
*/

// --- 1. Global Variables & State ---
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// --- 2. Page Initialization ---
document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();
    checkTheme();
    
    // Auto-load functions based on current page
    if (document.getElementById("cart-items")) {
        showCart();
    }
});

// --- 3. Theme Management ---
function checkTheme() {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
    }
}

function toggleDarkMode() {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
}

// --- 4. Cart Logic ---
function updateCartCount() {
    const el = document.getElementById("cart-count");
    if (el) el.innerText = cart.length;
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function buyItem(name, price) {
    cart.push({ id: Date.now(), name, price });
    saveCart();
    updateCartCount();
    alert(`${name} added to cart! 🛒`);
}

function showCart() {
    const cartBox = document.getElementById("cart-items");
    const totalBox = document.getElementById("total");
    const checkoutBtn = document.getElementById("checkout-btn");
    
    if (!cartBox) return;
    cartBox.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartBox.innerHTML = "<div class='card' style='width:100%'><h3>Your cart is empty. 🛍️</h3></div>";
        if (checkoutBtn) checkoutBtn.style.display = "none";
    } else {
        cart.forEach((item, index) => {
            total += item.price;
            cartBox.innerHTML += `
                <div class="card" style="width:100%; max-width:600px; margin:10px auto; display:flex; justify-content:space-between; align-items:center; padding:15px;">
                    <div style="text-align:left">
                        <h4 style="margin:0">${item.name}</h4>
                        <p style="margin:0; color:#007bff; font-weight:bold;">$${item.price.toLocaleString()}</p>
                    </div>
                    <button onclick="removeItem(${index})" style="width:auto; background:#dc3545; margin:0; padding:8px 15px;">Remove</button>
                </div>`;
        });
        if (checkoutBtn) checkoutBtn.style.display = "inline-block";
    }
    totalBox.innerText = "Total Amount: $" + total.toLocaleString();
}

function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    showCart();
    updateCartCount();
}

function clearCart() {
    if (confirm("Clear all items from cart?")) {
        cart = [];
        saveCart();
        showCart();
        updateCartCount();
    }
}

// --- 5. Checkout & Order Management ---
function showCheckout() {
    const section = document.getElementById("checkout-section");
    if (section) {
        section.style.display = "block";
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

function placeOrder() {
    const nameInput = document.getElementById("cust-name");
    const addrInput = document.getElementById("cust-address");

    if (!nameInput.value.trim() || !addrInput.value.trim()) {
        alert("Please provide full name and address! 📦");
        return;
    }

    showSuccessModal(nameInput.value, addrInput.value);
}

function showSuccessModal(name, address) {
    const modalHTML = `
        <div id="orderModal" class="modal" style="display:block;">
            <div class="modal-content">
                <div class="success-icon" style="background:#28a745; color:white; border-radius:50%; width:60px; height:60px; line-height:60px; margin:0 auto 15px; font-size:30px;">✓</div>
                <h2>Order Successful!</h2>
                <p>Thank you, <b>${name}</b>. Your order is on its way.</p>
                <button onclick="finalizeAndRedirect()" class="btn-home" style="background:#007bff; color:white; border:none; padding:12px; border-radius:5px; width:100%; cursor:pointer; font-weight:bold;">Continue Shopping</button>
            </div>
        </div>`;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function finalizeAndRedirect() {
    cart = [];
    saveCart();
    window.location.href = "index.html";
}

// --- 6. Auth & Misc ---
function login() {
    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();

    if (user === "admin" && pass === "1234") {
        alert("Login Successful! ✅");
        window.location.href = "index.html";
    } else {
        alert("Invalid Username or Password! ❌");
    }
}

function start() {
    alert("Welcome to TradeNova! Starting your crypto journey... 🚀");
}