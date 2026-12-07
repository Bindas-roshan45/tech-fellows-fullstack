// Display message when page loads
console.log("Day 03 Portfolio Website Loaded Successfully!");

// Select all navigation links
const navLinks = document.querySelectorAll("nav a");

// Add click event to navigation links
navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        console.log("Navigation clicked:", link.textContent);

    });

});