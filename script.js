```javascript id="v24l5d"
// WELCOME MESSAGE

alert("Welcome to Puma Shoe Store!");

// SELECT ALL BUY BUTTONS

let buttons = document.querySelectorAll(".buy-btn");

// CART COUNT

let cart = 0;

// LOOP THROUGH BUTTONS

buttons.forEach(function(button){

    button.addEventListener("click", function(){

        cart++;

        // UPDATE CART NUMBER

        document.getElementById("cart-count").innerText = cart;

        // POPUP MESSAGE

        alert("Product added to cart 🛒");

    });

});
```
