// User Information

document.getElementById("user").innerHTML =
localStorage.getItem("username");

document.getElementById("room").innerHTML =
localStorage.getItem("roomCode");

// Load Cart

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let table = document.getElementById("receiptTable");

let grandTotal = 0;

cart.forEach(function(item){

let total = item.qty * item.price;

grandTotal += total;

table.innerHTML += `

<tr>

<td>${item.name}</td>

<td>${item.qty}</td>

<td>₹${item.price}</td>

<td>₹${total}</td>

</tr>

`;

});

document.getElementById("total").innerHTML = grandTotal;

// Back Button

function goBack(){

window.location.href="room.html";

}