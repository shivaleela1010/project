
const contactButton = document.getElementById("contactBtn");

contactButton.addEventListener("click", function () {
    alert("Thank you for visiting my portfolio! Let's connect.");
});

// Highlight navigation link when clicked
const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {
        navLinks.forEach(item => item.classList.remove("active"));
        this.classList.add("active");
    });
});
