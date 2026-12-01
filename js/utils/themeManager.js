let themeToggle;

function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);

    themeToggle.setAttribute(
        "aria-label",
        theme === "dark"
            ? "Switch to light theme"
            : "Switch to dark theme"
    );

    themeToggle.setAttribute(
        "aria-pressed",
        theme === "dark"
    );

    // Notify other components about theme change
    window.dispatchEvent(
        new CustomEvent("themechange", {
            detail: { theme }
        })
    );
}


function toggleTheme() {

    const currentTheme = document.documentElement.getAttribute("data-theme");

    const newTheme = currentTheme === "dark" ? "light" : "dark";

    setTheme(newTheme);
}


export function initTheme() {

    themeToggle = document.querySelector(".theme_toggle");

    if (!themeToggle) {
        console.error("Theme toggle button was not found!");
        return;
    }

    const savedTheme = localStorage.getItem("theme");

    const initialTheme = savedTheme || "light";

    setTheme(initialTheme);

    themeToggle.addEventListener("click", toggleTheme);
}