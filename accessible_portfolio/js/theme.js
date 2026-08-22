"use strict";

const themeToggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("portfolio-theme");

const systemPrefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

const initialTheme =
    savedTheme ||
    (systemPrefersDark ? "dark" : "light");

document.documentElement.setAttribute(
    "data-theme",
    initialTheme
);


function updateThemeButton(theme) {

    if (!themeToggle) {
        return;
    }

    const isDark = theme === "dark";

    themeToggle.setAttribute(
        "aria-pressed",
        String(isDark)
    );

    themeToggle.setAttribute(
        "aria-label",
        isDark
            ? "Switch to light mode"
            : "Switch to dark mode"
    );

    themeToggle.innerHTML = `
        <span aria-hidden="true">
            ${isDark ? "☀️" : "🌙"}
        </span>

        <span class="theme-toggle-text">
            ${isDark ? "Light mode" : "Dark mode"}
        </span>
    `;
}


updateThemeButton(initialTheme);


if (themeToggle) {

    themeToggle.addEventListener(
        "click",
        () => {

            const currentTheme =
                document.documentElement.getAttribute(
                    "data-theme"
                );

            const newTheme =
                currentTheme === "dark"
                    ? "light"
                    : "dark";

            document.documentElement.setAttribute(
                "data-theme",
                newTheme
            );

            localStorage.setItem(
                "portfolio-theme",
                newTheme
            );

            updateThemeButton(newTheme);
        }
    );

}
