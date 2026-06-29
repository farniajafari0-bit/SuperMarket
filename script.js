// سبد خرید
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// بروزرسانی تعداد سبد خرید
function updateCartCount() {

    const count = document.getElementById("cart-count");

    if (count) {
        count.textContent = cart.length;
    }

}

// افزودن محصول به سبد
const buttons = document.querySelectorAll(".add-cart");

buttons.forEach(button => {

    button.addEventListener("click", function () {

        const product = this.closest(".product");

        const item = {

            name: product.dataset.name,

            price: Number(product.dataset.price)

        };

        cart.push(item);

        localStorage.setItem("cart", JSON.stringify(cart));

        updateCartCount();

        alert("✅ " + item.name + " به سبد خرید اضافه شد.");

    });

});

updateCartCount();
