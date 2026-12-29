
// LOGIN FORM
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        if (!email || !password) {
            alert("Please fill in all fields.");
            return;
        }

        alert("Login form submitted successfully! Demo only.");
        loginForm.reset();
    });
}

// REGISTRATION FORM
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("fullName").value.trim();
        const email = document.getElementById("registerEmail").value.trim();
        const password = document.getElementById("registerPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const terms = document.getElementById("acceptTerms").checked;

        if (!name || !email || !password || !confirmPassword) {
            alert("Please fill in all fields.");
            return;
        }

        if (password.length < 6) {
            alert("Password must contain at least 6 characters.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        if (!terms) {
            alert("Please accept the Terms and Conditions.");
            return;
        }

        alert("Account created successfully! Demo only.");
        registerForm.reset();
    });
}

// =================================
// SHOP PAGE FUNCTIONALITY
// =================================

const shopProducts = document.querySelectorAll(".shop-product");
const filterButtons = document.querySelectorAll(".filter-btn");
const productSearch = document.getElementById("productSearch");
const productResult = document.getElementById("productResult");
const noProducts = document.getElementById("noProducts");

// FILTER AND SEARCH PRODUCTS

function filterShopProducts() {
    const activeButton = document.querySelector(".filter-btn.active");
    const category = activeButton ? activeButton.dataset.filter : "all";
    const searchText = productSearch ? productSearch.value.toLowerCase().trim() : "";

    let visibleCount = 0;

    shopProducts.forEach(product => {
        const productCategory = product.dataset.category;
        const productName = product.querySelector("h3").textContent.toLowerCase();

        const categoryMatch = category === "all" || productCategory === category;
        const searchMatch = productName.includes(searchText);

        if (categoryMatch && searchMatch) {
            product.style.display = "";
            visibleCount++;
        } else {
            product.style.display = "none";
        }
    });

    if (productResult) {
        productResult.textContent = `Showing ${visibleCount} products`;
    }

    if (noProducts) {
        noProducts.hidden = visibleCount !== 0;
    }
}

filterButtons.forEach(button => {
    button.addEventListener("click", function () {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        this.classList.add("active");
        filterShopProducts();
    });
});

if (productSearch) {
    productSearch.addEventListener("input", filterShopProducts);
}

// ADD PRODUCTS TO CART

function getShopCart() {
    try {
        return JSON.parse(localStorage.getItem("elanCart")) || [];
    } catch {
        return [];
    }
}

function updateShopCartCount() {
    const cartCount = document.getElementById("cartCount");

    if (cartCount) {
        const cart = getShopCart();
        const totalItems = cart.reduce(
            (total, item) => total + (Number(item.quantity) || 1), 0
        );

        cartCount.textContent = totalItems;
    }
}

document.querySelectorAll(".add-cart-btn").forEach(button => {
    button.addEventListener("click", function () {

        const card = this.closest(".shop-product");
        const image = card?.querySelector("img")?.src || "";

        const name = this.dataset.name;
        const price = Number(this.dataset.price);

        if (!name || !price) {
            alert("Product information is missing.");
            return;
        }

        const cart = getShopCart();
        const existingProduct = cart.find(item => item.name === name);

        if (existingProduct) {
            existingProduct.quantity =
                (Number(existingProduct.quantity) || 1) + 1;

            if (!existingProduct.image) {
                existingProduct.image = image;
            }
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1,
                image: image
            });
        }

        localStorage.setItem("elanCart", JSON.stringify(cart));

        updateShopCartCount();

        alert(name + " added to your cart!");
    });
});

updateShopCartCount();

// =================================
// PRODUCT DETAILS FUNCTIONALITY
// DYNAMIC PRODUCT DETAILS

const detailLinks = document.querySelectorAll(".product-detail-link");

detailLinks.forEach(link => {
    link.addEventListener("click", function () {

       const product = {
    name: this.dataset.name,
    price: this.dataset.price,
    category: this.dataset.category,
    image: this.querySelector("img").src,
    description: this.dataset.description
};

        localStorage.setItem(
            "elanSelectedProduct",
            JSON.stringify(product)
        );
    });
});

// DISPLAY SELECTED PRODUCT

const savedProduct = JSON.parse(
    localStorage.getItem("elanSelectedProduct") || "null"
);

if (savedProduct && document.getElementById("mainProductImage")) {

    document.getElementById("mainProductImage").src = savedProduct.image;
    const thumbnailOne = document.getElementById("thumbnailOne");

if (thumbnailOne) {
    thumbnailOne.src = savedProduct.image;
}
    document.querySelector(".product-information h1").textContent =
        savedProduct.name;

    document.querySelector(".product-price").textContent =
        "Rs. " + Number(savedProduct.price).toLocaleString("en-PK");

    document.querySelector(".product-category").textContent =
        "ÉLAN " + savedProduct.category;
    }
// =================================

// SELECT PRODUCT SIZE

const sizeButtons = document.querySelectorAll(".size-btn");
const selectedSizeText = document.getElementById("selectedSize");

let selectedProductSize = "M";

sizeButtons.forEach(button => {
    button.addEventListener("click", function () {
        sizeButtons.forEach(btn => btn.classList.remove("active"));

        this.classList.add("active");

        selectedProductSize = this.dataset.size;

        if (selectedSizeText) {
            selectedSizeText.textContent = selectedProductSize;
        }
    });
});

// PRODUCT QUANTITY

const quantityInput = document.getElementById("productQuantity");
const decreaseButton = document.getElementById("decreaseQuantity");
const increaseButton = document.getElementById("increaseQuantity");

if (decreaseButton && increaseButton && quantityInput) {
    decreaseButton.addEventListener("click", function () {
        let quantity = Number(quantityInput.value);

        if (quantity > 1) {
            quantityInput.value = quantity - 1;
        }
    });

    increaseButton.addEventListener("click", function () {
        let quantity = Number(quantityInput.value);

        if (quantity < 10) {
            quantityInput.value = quantity + 1;
        }
    });
}

// PRODUCT IMAGE THUMBNAILS

const thumbnails = document.querySelectorAll(".thumbnail");
const mainProductImage = document.getElementById("mainProductImage");

thumbnails.forEach(thumbnail => {
    thumbnail.addEventListener("click", function () {
        if (mainProductImage) {
            mainProductImage.src = this.src;
        }

        thumbnails.forEach(img => img.classList.remove("active"));
        this.classList.add("active");
    });
});

// PRODUCT DETAILS ADD TO CART

// PRODUCT DETAILS ADD TO CART

const detailAddCart = document.getElementById("detailAddCart");

if (detailAddCart) {
    detailAddCart.addEventListener("click", function () {

        if (!savedProduct) {
            alert("Please select a product first.");
            return;
        }

        const quantity = Number(quantityInput.value);

        if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
            alert("Please select a quantity between 1 and 10.");
            return;
        }

        let cart = [];

        try {
            cart = JSON.parse(localStorage.getItem("elanCart")) || [];
        } catch {
            cart = [];
        }

        const productName =
            savedProduct.name + " - Size " + selectedProductSize;

        const productPrice = Number(savedProduct.price);
        const productImage = savedProduct.image || "";

        const existingProduct = cart.find(
            item => item.name === productName
        );

        if (existingProduct) {
            existingProduct.quantity =
                (Number(existingProduct.quantity) || 1) + quantity;
        } else {
            cart.push({
                name: productName,
                price: productPrice,
                quantity: quantity,
                image: productImage
            });
        }

        localStorage.setItem("elanCart", JSON.stringify(cart));

        alert(savedProduct.name + " added to cart!");
    });
}

// VIRTUAL SIZE GUIDE CALCULATOR

const sizeForm = document.getElementById("sizeForm");

if (sizeForm) {
    sizeForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const unit = document.getElementById("unit").value;
        const fitType = document.getElementById("fitType").value;

        const height = Number(document.getElementById("height").value);
        const chest = Number(document.getElementById("chest").value);
        const waist = Number(document.getElementById("waist").value);
        const hip = Number(document.getElementById("hip").value);

        const result = document.getElementById("sizeResult");

        if (
            !Number.isFinite(height) ||
            !Number.isFinite(chest) ||
            !Number.isFinite(waist) ||
            !Number.isFinite(hip) ||
            height <= 0 || chest <= 0 || waist <= 0 || hip <= 0
        ) {
            result.style.display = "block";
            result.innerHTML = "<p>Please enter valid positive measurements.</p>";
            return;
        }

        // Convert inches into centimeters
        const convert = value => unit === "in" ? value * 2.54 : value;

        const measurements = {
            height: convert(height),
            chest: convert(chest),
            waist: convert(waist),
            hip: convert(hip)
        };

        // Sample measurement ranges for the project
        const sizeCharts = {
            women: [
                { size: "XS", chest: 84, waist: 64, hip: 90 },
                { size: "S", chest: 89, waist: 69, hip: 95 },
                { size: "M", chest: 94, waist: 74, hip: 100 },
                { size: "L", chest: 99, waist: 79, hip: 105 },
                { size: "XL", chest: 104, waist: 84, hip: 110 }
            ],
            men: [
                { size: "XS", chest: 88, waist: 72, hip: 90 },
                { size: "S", chest: 94, waist: 78, hip: 96 },
                { size: "M", chest: 100, waist: 84, hip: 102 },
                { size: "L", chest: 106, waist: 90, hip: 108 },
                { size: "XL", chest: 112, waist: 96, hip: 114 }
            ]
        };

        const chart = sizeCharts[fitType];

        // Select the closest size based on chest, waist and hip
        let bestSize = null;
        let smallestDifference = Infinity;

        chart.forEach(item => {
            const difference =
                Math.abs(measurements.chest - item.chest) +
                Math.abs(measurements.waist - item.waist) +
                Math.abs(measurements.hip - item.hip);

            if (difference < smallestDifference) {
                smallestDifference = difference;
                bestSize = item.size;
            }
        });

        const sizeIndex = chart.findIndex(item => item.size === bestSize);

        let advice = "This is an approximate recommendation.";

        if (sizeIndex === 0 && smallestDifference > 25) {
            advice = "Your measurements are outside our sample chart. Please check the product's size details.";
        } else if (sizeIndex === 4 && smallestDifference > 25) {
            advice = "Your measurements are outside our sample chart. Please check the product's size details.";
        }

        result.style.display = "block";

        result.innerHTML = `
            <p class="eyebrow">YOUR SIZE RECOMMENDATION</p>
            <h3>${bestSize}</h3>
            <p>Based on your measurements, your suggested size is <strong>${bestSize}</strong>.</p>
            <p>${advice}</p>
            <p>Fit selected: ${fitType === "women" ? "Women's Fit" : "Men's Fit"}</p>
            <p>Height entered: ${Math.round(measurements.height)} cm</p>
        `;
    });

    sizeForm.addEventListener("reset", function () {
        const result = document.getElementById("sizeResult");
        result.style.display = "none";
        result.innerHTML = "";
    });
}

/* WISHLIST FUNCTIONALITY */

function getWishlist() {
    return JSON.parse(localStorage.getItem("elanWishlist") || "[]");
}

function saveWishlist(items) {
    localStorage.setItem("elanWishlist", JSON.stringify(items));
}

function addToWishlist(name, price, image) {
    let wishlist = getWishlist();

    const alreadyExists = wishlist.some(item => item.name === name);

    if (alreadyExists) {
        alert("This product is already in your wishlist.");
        return;
    }

    wishlist.push({
        name: name,
        price: price,
        image: image
    });

    saveWishlist(wishlist);
    alert("Product added to your wishlist!");
    displayWishlist();
}

function displayWishlist() {
    const container = document.getElementById("wishlistProducts");
    const emptyMessage = document.getElementById("emptyWishlist");
    const count = document.getElementById("wishlistCount");

    if (!container || !emptyMessage || !count) return;

    const wishlist = getWishlist();

    container.innerHTML = "";
    count.textContent = wishlist.length + " Items";

    emptyMessage.style.display = wishlist.length === 0 ? "block" : "none";

    wishlist.forEach((item, index) => {
        const card = document.createElement("div");
        card.className = "wishlist-card";

        const image = document.createElement("img");
        image.src = item.image ||
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=400&q=80";
        image.alt = item.name;

        const info = document.createElement("div");
        info.className = "wishlist-card-info";

        const heading = document.createElement("h3");
        heading.textContent = item.name;

        const price = document.createElement("p");
        price.textContent = "Rs. " + Number(item.price).toLocaleString("en-PK");

        const actions = document.createElement("div");
        actions.className = "wishlist-card-actions";

        const cartButton = document.createElement("button");
        cartButton.className = "wishlist-cart-btn";
        cartButton.textContent = "ADD TO CART";

        cartButton.addEventListener("click", function () {
            let cart = JSON.parse(localStorage.getItem("elanCart") || "[]");

           const existingProduct = cart.find(
    product => product.name === item.name
);

if (existingProduct) {
    existingProduct.quantity =
        (Number(existingProduct.quantity) || 1) + 1;
} else {
    cart.push({
        name: item.name,
        price: Number(item.price),
        quantity: 1,
        image: item.image || ""
    });
}

            localStorage.setItem("elanCart", JSON.stringify(cart));
            alert("Product added to cart!");
        });

        const removeButton = document.createElement("button");
        removeButton.className = "wishlist-remove-btn";
        removeButton.textContent = "REMOVE";

        removeButton.addEventListener("click", function () {
            let updatedWishlist = getWishlist();
            updatedWishlist.splice(index, 1);
            saveWishlist(updatedWishlist);
            displayWishlist();
        });

        actions.append(cartButton, removeButton);
        info.append(heading, price, actions);
        card.append(image, info);
        container.appendChild(card);
    });
}

document.addEventListener("DOMContentLoaded", function () {
    displayWishlist();
});

/* SHOPPING CART PAGE FUNCTIONALITY */

function getCartItems() {
    return JSON.parse(localStorage.getItem("elanCart") || "[]");
}

function saveCartItems(items) {
    localStorage.setItem("elanCart", JSON.stringify(items));
}

function displayCart() {
    const container = document.getElementById("cartItems");
    const emptyCart = document.getElementById("emptyCart");

    if (!container || !emptyCart) return;

    const cart = getCartItems();

    container.innerHTML = "";

    let subtotal = 0;
    let totalQuantity = 0;

    emptyCart.style.display = cart.length === 0 ? "block" : "none";

    cart.forEach((item, index) => {
        const quantity = Math.max(1, Number(item.quantity) || 1);
        const price = Number(item.price) || 0;

        subtotal += price * quantity;
        totalQuantity += quantity;

        const card = document.createElement("div");
        card.className = "cart-item";

        const image = document.createElement("img");
        image.src = item.image || "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=400&q=80";
        image.alt = item.name;

        const info = document.createElement("div");
        info.className = "cart-item-info";

        const name = document.createElement("h3");
        name.textContent = item.name;

        const priceText = document.createElement("p");
        priceText.textContent = "Rs. " + price.toLocaleString("en-PK");

        const quantityControls = document.createElement("div");
        quantityControls.className = "quantity-controls";

        const decrease = document.createElement("button");
        decrease.textContent = "−";

        const quantityText = document.createElement("span");
        quantityText.textContent = quantity;

        const increase = document.createElement("button");
        increase.textContent = "+";

        decrease.addEventListener("click", function () {
            let updated = getCartItems();

            if (updated[index].quantity > 1) {
                updated[index].quantity--;
            } else {
                updated.splice(index, 1);
            }

            saveCartItems(updated);
            displayCart();
        });

      increase.addEventListener("click", function () {
    let updated = getCartItems();

    if (updated[index].quantity < 10) {
        updated[index].quantity++;
    }

    saveCartItems(updated);
    displayCart();
});

        quantityControls.append(decrease, quantityText, increase);

        const remove = document.createElement("button");
        remove.className = "remove-cart-btn";
        remove.textContent = "Remove";

        remove.addEventListener("click", function () {
            let updated = getCartItems();
            updated.splice(index, 1);
            saveCartItems(updated);
            displayCart();
        });

        info.append(name, priceText, quantityControls, remove);

        const itemTotal = document.createElement("div");
        itemTotal.className = "cart-item-total";
        itemTotal.textContent = "Rs. " + (price * quantity).toLocaleString("en-PK");

        card.append(image, info, itemTotal);
        container.appendChild(card);
    });

    const shipping = subtotal > 0 ? 200 : 0;
    const total = subtotal + shipping;

    document.getElementById("cartItemCount").textContent =
        totalQuantity + (totalQuantity === 1 ? " Item" : " Items");

    document.getElementById("cartSubtotal").textContent =
        "Rs. " + subtotal.toLocaleString("en-PK");

    document.getElementById("cartShipping").textContent =
        "Rs. " + shipping.toLocaleString("en-PK");

    document.getElementById("cartTotal").textContent =
        "Rs. " + total.toLocaleString("en-PK");
}

document.addEventListener("DOMContentLoaded", displayCart);


/* CHECKOUT FUNCTIONALITY */

function displayCheckoutSummary() {
    const container = document.getElementById("checkoutItems");

    if (!container) return;

    const cart = JSON.parse(localStorage.getItem("elanCart") || "[]");

    container.innerHTML = "";

    let subtotal = 0;

    cart.forEach(item => {
        const price = Number(item.price) || 0;
        const quantity = Math.max(1, Number(item.quantity) || 1);

        subtotal += price * quantity;

        const product = document.createElement("div");
        product.className = "checkout-product";

        const details = document.createElement("div");

        const name = document.createElement("strong");
        name.textContent = item.name;

        const qty = document.createElement("p");
        qty.textContent = "Quantity: " + quantity;

        details.append(name, qty);

        const amount = document.createElement("strong");
        amount.textContent =
            "Rs. " + (price * quantity).toLocaleString("en-PK");

        product.append(details, amount);
        container.appendChild(product);
    });

    const shipping = subtotal > 0 ? 200 : 0;

    document.getElementById("checkoutSubtotal").textContent =
        "Rs. " + subtotal.toLocaleString("en-PK");

    document.getElementById("checkoutShipping").textContent =
        "Rs. " + shipping.toLocaleString("en-PK");

    document.getElementById("checkoutTotal").textContent =
        "Rs. " + (subtotal + shipping).toLocaleString("en-PK");
}

document.addEventListener("DOMContentLoaded", function () {

    displayCheckoutSummary();

    const form = document.getElementById("checkoutForm");

    if (!form) return;

    form.addEventListener("submit", function (event) {
        
            event.preventDefault();

        const cart = JSON.parse(
            localStorage.getItem("elanCart") || "[]"
        );

        if (cart.length === 0) {
            alert("Your cart is empty. Please add a product first.");
            return;
        }

        if (!form.reportValidity()) return;

        const customerName =
            document.getElementById("fullName").value.trim();

        const selectedPayment = document.querySelector(
            'input[name="payment"]:checked'
        );

        const payment = selectedPayment
            ? selectedPayment.value
            : "Not selected";

        const orderMessage =
            document.getElementById("orderMessage");

        if (!orderMessage) {
            alert("Order message section not found!");
            return;
        }

        // Calculate order total

        const orderSubtotal = cart.reduce((sum, item) => {
            return sum +
                (Number(item.price) * Number(item.quantity || 1));
        }, 0);

        const orderShipping = orderSubtotal > 0 ? 200 : 0;

        // Save order in account history

        const savedOrders = JSON.parse(
            localStorage.getItem("elanOrders") || "[]"
        );

        savedOrders.push({
            id: Date.now(),
            date: new Date().toLocaleDateString(),
            total: orderSubtotal + orderShipping
        });

        localStorage.setItem(
            "elanOrders",
            JSON.stringify(savedOrders)
        );

        // Show confirmation message

        orderMessage.innerHTML = `
            <h2>Thank You, ${customerName}!</h2>
            <p>Your demo order has been placed successfully.</p>
            <p>Payment Method: <strong>${payment}</strong></p>
            <p>Thank you for shopping with ÉLAN Fashion Studio.</p>
        `;

        orderMessage.style.display = "block";

        // Clear cart after successful order

        localStorage.removeItem("elanCart");

        displayCheckoutSummary();

        orderMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

});

/* MY ACCOUNT FUNCTIONALITY */

document.addEventListener("DOMContentLoaded", function () {

    const accountForm = document.getElementById("accountForm");

    if (!accountForm) return;

    const profileFields = [
        "accountName",
        "accountEmail",
        "accountPhone",
        "accountCity"
    ];

    // Load saved profile information
    const savedProfile = JSON.parse(
        localStorage.getItem("elanProfile") || "{}"
    );

    profileFields.forEach(id => {
        const field = document.getElementById(id);

        if (field && savedProfile[id]) {
            field.value = savedProfile[id];
        }
    });

    // Save profile information
    accountForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const profile = {};

        profileFields.forEach(id => {
            profile[id] = document.getElementById(id).value.trim();
        });

        localStorage.setItem("elanProfile", JSON.stringify(profile));

        document.getElementById("profileMessage").textContent =
            "Your profile information has been saved successfully.";
    });

    // Display order history
    const ordersContainer = document.getElementById("accountOrders");

    const orders = JSON.parse(
        localStorage.getItem("elanOrders") || "[]"
    );

    if (ordersContainer && orders.length > 0) {

        ordersContainer.innerHTML = "";

        orders.forEach(order => {

            const item = document.createElement("div");
            item.className = "account-order-item";

            const details = document.createElement("div");

            const orderTitle = document.createElement("strong");
            orderTitle.textContent = "Order #" + order.id;

            const orderDate = document.createElement("p");
            orderDate.textContent = order.date;

            details.append(orderTitle, orderDate);

            const amount = document.createElement("strong");
            amount.textContent = "Rs. " +
                Number(order.total).toLocaleString("en-PK");

            item.append(details, amount);
            ordersContainer.appendChild(item);
        });
    }
});
