function sayHello() {
    alert("Welcome to Ryan's creative world! 🚀");
}

console.log("Ryan's portfolio is running successfully!");
 const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {
    document.body.style.background = "#12351f";

    alert("Your theme has changed! 💚");
});
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const status = document.getElementById("formStatus");

    if (name && email && message) {
        status.textContent =
            "Thank you, " + name + "! Your message has been received.";

        contactForm.reset();
    }

});
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
document.addEventListener("DOMContentLoaded", function () {

    const backToTop = document.getElementById("backToTop");

    if (!backToTop) {
        console.error("Back to top button not found!");
        return;
    }

    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }
    });

    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

});