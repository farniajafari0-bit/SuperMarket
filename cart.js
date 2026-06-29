// دریافت سبد خرید
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cart-items");
const totalPrice = document.getElementById("total-price");
const cartCount = document.getElementById("cart-count");

// بروزرسانی تعداد کنار آیکون سبد
function updateCartCount() {
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

// نمایش محصولات
function renderCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
        <div class="product">
            <h3>🛒 سبد خرید شما خالی است.</h3>
        </div>
        `;

        totalPrice.textContent = "۰ تومان";

        updateCartCount();

        return;
    }

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price;

        cartItems.innerHTML += `

        <div class="product">

            <h3>${item.name}</h3>

            <p>${item.price.toLocaleString()} تومان</p>

            <button onclick="removeItem(${index})">
                🗑 حذف
            </button>

        </div>

        `;

    });

    totalPrice.textContent = total.toLocaleString() + " تومان";

    updateCartCount();

}

// حذف یک محصول
function removeItem(index) {

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    renderCart();

}

// پاک کردن کل سبد
document.getElementById("clear-cart").addEventListener("click", function () {

    cart = [];

    localStorage.setItem("cart", JSON.stringify(cart));

    renderCart();

});

// ثبت سفارش
document.getElementById("checkout").addEventListener("click", function () {

    if (cart.length === 0) {

        alert("سبد خرید خالی است.");

        return;
    }

    alert("✅ سفارش شما با موفقیت ثبت شد.");

    cart = [];

    localStorage.setItem("cart", JSON.stringify(cart));

    renderCart();

});

renderCart();