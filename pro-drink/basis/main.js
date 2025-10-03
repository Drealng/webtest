// Enhanced cart logic for NG Soft Drinks with checkout list
let cartCount = 0;
let cartItems = {};

function updateCart() {
    document.getElementById('cart-count').textContent = cartCount;
}

function updateCheckoutList() {
    const list = document.getElementById('checkout-items');
    list.innerHTML = '';
    for (const [item, qty] of Object.entries(cartItems)) {
        const li = document.createElement('li');
        li.textContent = `${item} x${qty}`;
        list.appendChild(li);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.add-to-cart');
    buttons.forEach(btn => {
        btn.addEventListener('click', function() {
            const product = btn.getAttribute('data-product');
            cartCount++;
            cartItems[product] = (cartItems[product] || 0) + 1;
            updateCart();
            updateCheckoutList();
        });
    });
    updateCart();
    updateCheckoutList();

    // Show checkout list when cart is clicked
    const cartCounter = document.getElementById('cart-counter');
    if (cartCounter) {
        cartCounter.style.cursor = 'pointer';
        cartCounter.addEventListener('click', function() {
            document.getElementById('checkout-list').style.display = 'block';
        });
    }
    // Close checkout list
    const closeBtn = document.getElementById('close-checkout');
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            document.getElementById('checkout-list').style.display = 'none';
        });
    }

    // Add support for 'View Cart List' button
    const viewCartBtn = document.getElementById('view-cart');
    if (viewCartBtn) {
        viewCartBtn.addEventListener('click', function() {
            document.getElementById('checkout-list').style.display = 'block';
        });
    }
});
