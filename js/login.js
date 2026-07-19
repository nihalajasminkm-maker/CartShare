// Create New Room
function createRoom() {

    const username = document.getElementById("username").value.trim();

    if (username === "") {
        alert("Please enter your name.");
        return;
    }

    // Generate Random Room Code
    const roomCode = Math.random().toString(36).substring(2, 8).toUpperCase();

    // Save to Local Storage
    localStorage.setItem("username", username);
    localStorage.setItem("roomCode", roomCode);

    alert("Room Created Successfully!\n\nRoom Code: " + roomCode);

    // Redirect
    window.location.href = "room.html";
}


// Join Existing Room
function joinRoom() {

    const username = document.getElementById("username").value.trim();
    const roomCode = document.getElementById("roomcode").value.trim().toUpperCase();

    if (username === "" || roomCode === "") {
        alert("Please enter both Name and Room Code.");
        return;
    }

    localStorage.setItem("username", username);
    localStorage.setItem("roomCode", roomCode);

    alert("Joined Room Successfully!");

    window.location.href = "room.html";
}