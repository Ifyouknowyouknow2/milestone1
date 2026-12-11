
// Welcome message
console.log("Welcome to Anshiki's Portfolio!");

// Navbar link click effect
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        console.log("Navigating to " + link.innerText);
    });
});
