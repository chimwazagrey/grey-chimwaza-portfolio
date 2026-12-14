let links = document.querySelectorAll("nav a");
let sections = document.querySelectorAll("main section");

sections.forEach(function(section) {
    section.style.display = "none";
});

document.querySelector("#home").style.display = "block";

links.forEach(function(link) {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        let target = link.getAttribute("href");

        sections.forEach(function(section) {
            section.style.display = "none";
        });

        document.querySelector(target).style.display = "block";
    });
});

// Dark Mode
let themeButton = document.querySelector("#themeButton");

themeButton.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
});