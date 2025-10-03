// Contact page specific JS (e.g., form submission)
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for contacting us! We will get back to you soon.');
            form.reset();
        });
    }
    // Cart counter logic (if needed for consistency)
    const cartCounter = document.getElementById('cart-counter');
    if (cartCounter) {
        cartCounter.style.cursor = 'pointer';
        cartCounter.addEventListener('click', function() {
            alert('Cart functionality is not available on the contact page.');
        });
    }
    // View Cart List button logic
    const viewCartBtn = document.getElementById('view-cart');
    if (viewCartBtn) {
        viewCartBtn.addEventListener('click', function() {
            alert('Cart functionality is not available on the contact page.');
        });
    }
});
