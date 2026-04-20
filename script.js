let cart = {};

document.addEventListener('DOMContentLoaded', () => {

    // Sticky Navbar
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileMenuIcon = document.querySelector('.mobile-menu-icon');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav a');
    let isMobileMenuOpen = false;

    mobileMenuIcon.addEventListener('click', () => {
        isMobileMenuOpen = !isMobileMenuOpen;
        if (isMobileMenuOpen) {
            mobileNav.classList.add('active');
            mobileMenuIcon.innerHTML = '<i class="fas fa-times"></i>';
        } else {
            mobileNav.classList.remove('active');
            mobileMenuIcon.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });

    // Close mobile menu when a link is clicked
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
            mobileMenuIcon.innerHTML = '<i class="fas fa-bars"></i>';
            isMobileMenuOpen = false;
        });
    });

    // Active link highlighting on scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') && link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
});

// Cart State Management
function updateQuantity(itemName, price, change) {
    if (!cart[itemName]) {
        cart[itemName] = { price: price, quantity: 0 };
    }

    cart[itemName].quantity += change;

    if (cart[itemName].quantity <= 0) {
        delete cart[itemName];
    }

    updateCartUI();
}

function updateCartUI() {
    let totalItems = 0;
    let totalPrice = 0;

    // Update menu item quantity displays
    // First reset all to 0
    document.querySelectorAll('.qty-display').forEach(el => el.innerText = '0');

    for (const [itemName, itemDetails] of Object.entries(cart)) {
        totalItems += itemDetails.quantity;
        totalPrice += (itemDetails.price * itemDetails.quantity);

        // Update the quantity display in the menu (convert name to ID format)
        const idName = itemName.replace(/[^a-zA-Z0-9]/g, '-');
        const qtyElement = document.getElementById(`qty-${idName}`);
        if (qtyElement) {
            qtyElement.innerText = itemDetails.quantity;
        }
    }

    // Update floating badge
    document.getElementById('cart-badge').innerText = totalItems;

    // Update Cart Modal Footer
    document.getElementById('cart-total-count').innerText = totalItems;
    document.getElementById('cart-total-price').innerText = `₹${totalPrice}`;

    // Update Cart Modal Items
    renderCartModalItems();
}

function renderCartModalItems() {
    const container = document.getElementById('cart-items-container');
    container.innerHTML = '';

    const cartKeys = Object.keys(cart);

    if (cartKeys.length === 0) {
        container.innerHTML = '<p class="empty-cart-msg">Your cart is empty.</p>';
        return;
    }

    cartKeys.forEach(itemName => {
        const item = cart[itemName];
        const idName = itemName.replace(/[^a-zA-Z0-9]/g, '-');

        const itemHTML = `
            <div class="cart-item">
                <div class="cart-item-details">
                    <h4>${itemName}</h4>
                    <p>₹${item.price}</p>
                </div>
                <div class="cart-item-actions">
                    <button class="btn-qty minus" onclick="updateQuantity('${itemName}', ${item.price}, -1)"><i class="fas fa-minus"></i></button>
                    <span class="qty-display">${item.quantity}</span>
                    <button class="btn-qty plus" onclick="updateQuantity('${itemName}', ${item.price}, 1)"><i class="fas fa-plus"></i></button>
                </div>
            </div>
        `;
        container.innerHTML += itemHTML;
    });
}

function openCart() {
    document.getElementById('cart-modal').classList.add('open');
}

function closeCart() {
    document.getElementById('cart-modal').classList.remove('open');
}

function submitOrder() {
    const cartKeys = Object.keys(cart);
    if (cartKeys.length === 0) {
        alert("Your cart is empty! Please add items before ordering.");
        return;
    }

    const tableNumber = document.getElementById('table-number').value.trim();
    if (!tableNumber) {
        alert("Please enter your Table Number.");
        document.getElementById('table-number').focus();
        return;
    }

    let totalItems = 0;
    let orderDetailsText = "";

    cartKeys.forEach(itemName => {
        const item = cart[itemName];
        orderDetailsText += `- ${itemName} × ${item.quantity}\n`;
        totalItems += item.quantity;
    });

    const message = `Table No: ${tableNumber}\n\nOrder Details:\n${orderDetailsText}\nTotal Items: ${totalItems}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/9499912508?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
}
