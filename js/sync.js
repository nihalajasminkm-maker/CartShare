// Sync cart when Local Storage changes

window.addEventListener("storage", function(event){

    if(event.key === "cart"){

        cart = JSON.parse(localStorage.getItem("cart")) || [];

        displayCart();

    }

    if(event.key === "activity"){

        showActivity();

    }

});