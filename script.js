const menuButton = document.getElementById("menuButton");
const navbar = document.getElementById("navbar");
const pageBody = document.querySelector("body");

pageBody.classList.add("menu-ready");

menuButton.addEventListener("click", function () {
    navbar.classList.toggle("open");

    if (navbar.classList.contains("open")) {
        menuButton.textContent = "Close menu";
    } else {
        menuButton.textContent = "Open menu";
    }
});