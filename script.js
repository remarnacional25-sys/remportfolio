
// Get the button
const themeToggle = document.getElementById("theme-toggle");

// Check saved theme
const savedTheme = localStorage.getItem("theme");

// Apply saved theme
if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

// Update button text
function updateButton() {
    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀️";
        themeToggle.setAttribute("aria-label", "Switch to light mode");
    } else {
        themeToggle.textContent = "🌙";
        themeToggle.setAttribute("aria-label", "Switch to dark mode");
    }
}

// Set initial button text
updateButton();

// Toggle theme when clicked
themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    // Save selected theme
    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }

    // Update button
    updateButton();

});


