// Product list with updated prices
const products = [
  {
    name: "Apple Drink",
    price: 2000,
    image: "img/Ng apple drink.jpg",
    description: "Sweet, crisp, and bursting with apple flavor. Perfect for any occasion!"
  },
  {
    name: "Strawberry Drink",
    price: 2000,
    image: "img/ng_sberry drink.jpg",
    description: "Enjoy the fresh taste of strawberries in every bubbly sip!"
  },
  {
    name: "Orange Drink",
    price: 2000,
    image: "img/orang oneee.jpg",
    description: "Classic orange soda with a zesty twist. Refreshment guaranteed!"
  }
];

// Track items in cart
let cart = [];

// Wait for HTML to load before running scripts
document.addEventListener("DOMContentLoaded", () => {
  const productList = document.getElementById("product-list");
  const cartCount = document.getElementById("cart-count");
  const checkoutList = document.getElementById("checkout-list");
  const checkoutItems = document.getElementById("checkout-items");
  const closeBtn = document.getElementById("close-checkout");

  // Dynamically create product cards
  productList.innerHTML = "";
  products.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h2>${product.name}</h2>
      <p>${product.description}</p>
      <p class="price">₦${product.price.toLocaleString()}</p>
      <button class="add-to-cart" data-product="${product.name}">Add to Cart</button>
    `;
    productList.appendChild(card);
  });

  // Add to Cart functionality
  productList.addEventListener("click", (e) => {
    if (e.target.classList.contains("add-to-cart")) {
      const productName = e.target.getAttribute("data-product");
      const selectedProduct = products.find(p => p.name === productName);

      if (selectedProduct) {
        cart.push(selectedProduct);
        cartCount.textContent = cart.length;
        updateCheckout();
        showCheckout();
      }
    }
  });

  // Close checkout panel
  closeBtn.addEventListener("click", () => {
    checkoutList.style.display = "none";
  });

  // Function to show checkout panel
  function showCheckout() {
    checkoutList.style.display = "block";
  }

  // Function to update checkout items
  function updateCheckout() {
    checkoutItems.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
      const li = document.createElement("li");
      li.textContent = `${item.name} - ₦${item.price.toLocaleString()}`;
      checkoutItems.appendChild(li);
      total += item.price;
    });

    const totalLi = document.createElement("li");
    totalLi.innerHTML = `<strong>Total: ₦${total.toLocaleString()}</strong>`;
    checkoutItems.appendChild(totalLi);
  }
});
