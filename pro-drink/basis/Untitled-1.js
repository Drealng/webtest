// Show welcome alert on home page load
window.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.endsWith('home.html')) {
        setTimeout(function() {
            alert('Welcome to NG Soft Drinks!');
        }, 500);
    }
}) 

// Example: Update cart count (simulate adding to cart)
function addToCart() {
    var cartCount = document.getElementById('cart-count');
    var count = parseInt(cartCount.textContent, 10) || 0;
    cartCount.textContent = count + 1;
}