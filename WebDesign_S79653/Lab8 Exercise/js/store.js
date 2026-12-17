let cart = [];

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const toastMessage = document.getElementById("toastMessage");

const cartToast = new bootstrap.Toast(
    document.getElementById("cartToast")
);

// Add product to cart
document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", function () {
        const name = this.dataset.name;
        const price = Number(this.dataset.price);

        cart.push({ name, price });

        cartCount.textContent = cart.length;
        updateCart();

        toastMessage.textContent = name + " added to cart.";
        cartToast.show();
    });
});

// Update shopping cart
function updateCart() {
    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<li class="list-group-item">Your cart is empty.</li>';
    }

    cart.forEach(item => {
        const li = document.createElement("li");

        li.className = "list-group-item";
        li.textContent = item.name + " - RM " +
            item.price.toFixed(2);

        cartItems.appendChild(li);
        total += item.price;
    });

    cartTotal.textContent = total.toFixed(2);
}