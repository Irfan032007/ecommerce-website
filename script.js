
const products = [
    {
        name: "Headphones",
        price: 999,
        category: "Electronics",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAvE-GEFTaEJFtKpuGMtJDUP3nVSwlujHwSgE8pySCJA&s=10"
    },
    {
        name: "Smart Watch",
        price: 1499,
        category: "Electronics",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzi46CzQKf5_qB7Zn57_tEJaUYqkrnjygH-BoWJh6kKsyHs-L8pqhgpsI&s=10"
    },
    {
        name: "Shoes",
        price: 1999,
        category: "Fashion",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQT_2tPMAGU5wD9tVX_yCcz3yoDMoFfZCmyO_tuFPN5zQ&s=10"
    },
    {
        name: "T-Shirt",
        price: 599,
        category: "Fashion",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkRqAKW29yB3HZlHxO3OhNwChQDALay9yMJ_F2gAZNgMsc7PnF4b9htW0&s=10"
    },
    {
        name: "Backpack",
        price: 899,
        category: "Accessories",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDg9hcInSfUtQmvwQKTubl7C4UkawX82Wq0bZ1qnmVrtvRU8YMlk1XN_rW&s=10"
    },
    {
        name: "Sunglasses",
        price: 499,
        category: "Accessories",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1B_vnnJU8je_Nzvl7bka4vLkm1ZQqedmTN_G0NOwX2kE5uPsK_YE9Pnk&s=10"
    }
];

let cart = [];

function displayProducts(items) {
    const container = document.getElementById("products");

    container.innerHTML = "";

    items.forEach((product) => {
        container.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
                <button onclick="addToCart('${product.name}')">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

function addToCart(name) {
    const product = products.find(p => p.name === name);

    cart.push(product);

    updateCart();

    alert("Product added to cart!");
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        cartItems.innerHTML += `
            <p>
                ${item.name} - ₹${item.price}
                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </p>
        `;
    });

    document.getElementById("total").innerText =
        "Total: ₹" + total;

    document.getElementById("cart-count").innerText =
        cart.length;
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

function filterProducts(category) {
    if (category === "All") {
        displayProducts(products);
    } else {
        const filtered = products.filter(
            p => p.category === category
        );

        displayProducts(filtered);
    }
}

document.getElementById("search").addEventListener("input", function() {
    const value = this.value.toLowerCase();

    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(value)
    );

    displayProducts(filtered);
});

function showCart() {
    document.getElementById("cart-section")
        .scrollIntoView({ behavior: "smooth" });
}

function showProducts() {
    document.getElementById("products")
        .scrollIntoView({ behavior: "smooth" });
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    document.getElementById("checkout-section").style.display = "block";

    document.getElementById("checkout-section")
        .scrollIntoView({ behavior: "smooth" });
}

document.getElementById("checkout-form").addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const name = document.getElementById("customer-name").value;
    const phone = document.getElementById("customer-phone").value;
    const email = document.getElementById("customer-email").value;
    const address = document.getElementById("customer-address").value;
    const city = document.getElementById("customer-city").value;
    const pincode = document.getElementById("customer-pincode").value;
    const payment = document.getElementById("payment-method").value;

    let total = 0;

    cart.forEach(item => {
        total += item.price;
    });

    alert(
        "ORDER CONFIRMED!\n\n" +
        "Customer: " + name +
        "\nPhone: " + phone +
        "\nEmail: " + email +
        "\nAddress: " + address +
        "\nCity: " + city +
        "\nPIN Code: " + pincode +
        "\nPayment: " + payment +
        "\nTotal Amount: ₹" + total
    );

    cart = [];

    updateCart();

    document.getElementById("checkout-form").reset();

    document.getElementById("checkout-section").style.display = "none";

});

displayProducts(products);
updateCart();
