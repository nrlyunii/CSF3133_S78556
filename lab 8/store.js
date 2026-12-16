let cart = [];
let total = 0;

const cartCount =
document.getElementById("cartCount");

const cartItems =
document.getElementById("cartItems");

const cartTotal =
document.getElementById("cartTotal");

document.querySelectorAll(".add-cart")
.forEach(button => {

button.addEventListener("click", () => {

const product =
button.dataset.name;

const price =
Number(button.dataset.price);

cart.push(product);

total += price;

cartCount.textContent =
cart.length;

cartItems.innerHTML = "";

cart.forEach(item => {

const li =
document.createElement("li");

li.textContent = item;

cartItems.appendChild(li);

});

cartTotal.textContent = total;

const toastElement =
document.getElementById("cartToast");

const toast =
new bootstrap.Toast(toastElement);

toast.show();

});

});