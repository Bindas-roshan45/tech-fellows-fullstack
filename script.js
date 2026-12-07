// Task 4: Print message when page loads
console.log("Personal Profile Page Loaded Successfully!");

// Select button and message paragraph
const button = document.getElementById("messageButton");
const message = document.getElementById("message");

// Add click event
button.addEventListener("click", function () {
    message.textContent = "Hello Roshan! Keep learning and building projects!";
});