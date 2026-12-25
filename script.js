const cart = [];
let paymentComplete = false;

function addToCart(name, price) {
    if (typeof name !== "string" || !name.trim() || !Number.isFinite(price) || price <= 0) {
        document.getElementById("cart-status").textContent =
            "This item could not be added. Please try again.";
        return;
    }

    paymentComplete = false;
    const checkoutButton = document.getElementById("checkout-button");
    checkoutButton.disabled = false;
    checkoutButton.textContent = "Pay Now (Demo)";

    const existingItem = cart.find(item => item.name === name && item.price === price);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price, quantity: 1 });
    }

    renderCart();
    document.getElementById("cart-status").textContent =
        `${name} added to your cart. Payment not complete.`;
}

function renderCart() {
    const cartItems = document.getElementById("cart-items");
    const cartCounts = document.querySelectorAll(".cart-count");
    const totalElement = document.getElementById("total");

    cartItems.replaceChildren();

    const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    cartCounts.forEach(cartCount => {
        cartCount.textContent = itemCount;
    });
    totalElement.textContent = `Total: Nu. ${totalPrice.toLocaleString()}`;

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty.";
        return;
    }

    cart.forEach(item => {
        const row = document.createElement("div");
        row.className = "cart-item";

        const name = document.createElement("span");
        name.textContent = item.name;

        const details = document.createElement("span");
        details.textContent =
            `Qty: ${item.quantity} | Nu. ${item.price.toLocaleString()} each`;

        row.append(name, details);
        cartItems.append(row);
    });
}

function checkout() {
    const status = document.getElementById("cart-status");

    if (cart.length === 0) {
        status.textContent = "Payment not complete. Your cart is empty.";
        return;
    }

    if (paymentComplete) {
        return;
    }

    paymentComplete = true;
    status.textContent =
        "Payment done (demo). Order complete. Your items are being delivered to you.";
    const checkoutButton = document.getElementById("checkout-button");
    checkoutButton.disabled = true;
    checkoutButton.textContent = "Order Complete";
}
