

const cart = [];
const cartItemsContainer = document.querySelector("#cart-items");

function displayCart() {

    cartItemsContainer.innerHTML = "";

    //To check whether the cart is empty
    if (cart.length === 0) {

        cartItemsContainer.innerHTML = `
            <p class="text-secondary small mb-0">
            Your cart is empty. Add some delicious treats to get started!
            </p>
        `;

        return;
    }

}



const addToCartButtons = document.querySelectorAll(".add-to-cart");

console.log(addToCartButtons.length);

addToCartButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const treatName = button.dataset.name;
        const treatPrice = button.dataset.price;

        const existingTreat = cart.find(function(item) {
            return item.name === treatName;
        });

        if (existingTreat) {

            existingTreat.quantity++;

        } else {

            cart.push({
                name: treatName,
                price: Number(treatPrice),
                quantity: 1

            });

        }





        //cart.push({
            //name: treatName,
           // price: Number(treatPrice)
       // });
        
        console.log(cart); 
       //console.log(JSON.stringify(cart, null, 2));
        //console.log(treatName);
        //console.log(treatPrice);
        //console.log("A treat was added");
    });
});