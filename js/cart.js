// Get user details
const username = localStorage.getItem("username");
const roomCode = localStorage.getItem("roomCode");

document.getElementById("displayName").innerHTML = username;
document.getElementById("displayRoom").innerHTML = roomCode;

// Load existing cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Load page
displayCart();

// Add Item
function addItem(){

let name=document.getElementById("itemName").value.trim();
let qty=parseInt(document.getElementById("itemQty").value);
let price=parseFloat(document.getElementById("itemPrice").value);

if(name==="" || isNaN(qty) || isNaN(price)){

alert("Please fill all fields.");

return;

}

cart.push({

name:name,
qty:qty,
price:price

});

localStorage.setItem("cart",JSON.stringify(cart));

addActivity(username+" added "+name);

displayCart();

document.getElementById("itemName").value="";
document.getElementById("itemQty").value="";
document.getElementById("itemPrice").value="";

}

// Display Cart
function displayCart(){

let table=document.getElementById("cartTable");

table.innerHTML="";

let grandTotal=0;

cart.forEach(function(item,index){

let total=item.qty*item.price;

grandTotal+=total;

table.innerHTML+=`

<tr>

<td>${item.name}</td>

<td>${item.qty}</td>

<td>₹${item.price}</td>

<td>₹${total}</td>

<td>

<button
class="btn btn-danger btn-sm"
onclick="removeItem(${index})">

Delete

</button>

</td>

</tr>

`;

});

document.getElementById("grandTotal").innerHTML=grandTotal;

}

// Remove Item

function removeItem(index){

addActivity(username+" removed "+cart[index].name);

cart.splice(index,1);

localStorage.setItem("cart",JSON.stringify(cart));

displayCart();

}

// Activity Log

function addActivity(message){

let activity=JSON.parse(localStorage.getItem("activity")) || [];

activity.unshift(message);

localStorage.setItem("activity",JSON.stringify(activity));

showActivity();

}

function showActivity(){

    let list = document.getElementById("activityLog");

    list.innerHTML = "";

    let activity = JSON.parse(localStorage.getItem("activity")) || [];

    if(activity.length === 0){

        list.innerHTML = "<li>No activity yet.</li>";

        return;

    }

    activity.forEach(function(log){

        list.innerHTML += `<li>${log}</li>`;

    });

}

showActivity();

// Logout
function clearCart(){

    if(confirm("Clear all items from the cart?")){

        cart = [];

        localStorage.removeItem("cart");

        addActivity(username + " cleared the cart");

        displayCart();

    }

}
function logout(){

    if(confirm("Are you sure you want to logout?")){

        localStorage.removeItem("username");
        localStorage.removeItem("roomCode");

        window.location.href = "index.html";

    }

}