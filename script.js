let cartCount = 0;
let totalPrice = 0;

function addToCart(productName, price) {

    cartCount++;
    totalPrice += price;

    document.getElementById("cartCount").innerText = cartCount;
    document.getElementById("totalPrice").innerText = totalPrice;

    let cartItems = document.getElementById("cartItems");

    let item = document.createElement("div");

    item.className = "cart-item";

    item.innerHTML = `
        <h4>${productName}</h4>
        <p>Price: ₹${price}</p>
    `;

    cartItems.appendChild(item);
}

function toggleCart() {
    document.getElementById("cartSidebar")
    .classList.toggle("active");
}

function placeOrder() {

    if(cartCount === 0){
        alert("Your cart is empty!");
        return;
    }

    alert("Order Placed Successfully!");

    cartCount = 0;
    totalPrice = 0;

    document.getElementById("cartItems").innerHTML = "";
    document.getElementById("cartCount").innerText = "0";
    document.getElementById("totalPrice").innerText = "0";
}

function searchProduct() {

    let input =
    document.getElementById("searchInput")
    .value
    .toLowerCase();

    let cards =
    document.querySelectorAll(".card");

    cards.forEach(card => {

        let title =
        card.querySelector("h3")
        .textContent
        .toLowerCase();

        if(title.includes(input)) {
            card.style.display = "";
        }
        else {
            card.style.display = "none";
        }
    });
}