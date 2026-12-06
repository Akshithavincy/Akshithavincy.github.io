// Dark mode

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "Light mode";
    } else {
        themeBtn.textContent = "Dark mode";
    }
});

// Highlight skills

const skillButtons = document.querySelectorAll(".skills button");

skillButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        button.classList.toggle("active");
    });
});