// Typing animation
if (typeof Typed !== "undefined" && document.querySelector(".typing")) {
    new Typed(".typing", {
        strings: [
            "Cybersecurity Student",
            "GRC Enthusiast",
            "Cybersecurity Professional",
            "Software Developer",
            "AI Governance Enthusiast"
        ],
        typeSpeed: 70,
        backSpeed: 50,
        backDelay: 1500,
        loop: true
    });
}

// Mobile navigation
const menuicon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");

if (menuicon && navbar) {
    menuicon.onclick = () => {
        menuicon.classList.toggle("bx-x");
        navbar.classList.toggle("active");
    };

    document.querySelectorAll(".navbar a").forEach(link => {
        link.addEventListener("click", () => {
            menuicon.classList.remove("bx-x");
            navbar.classList.remove("active");
        });
    });
}
