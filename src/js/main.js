import "./components/app-header.js";
import "./components/app-button.js";

const categories = ["creatures", "monsters", "materials", "equipment", "treasure"];

document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("category-buttons");
    if (container) {
        categories.forEach(category => {
            const btn = document.createElement("app-button");
            btn.setAttribute("href", `category.html?category=${category}`);

            const label = document.createElement("span");
            label.slot = "label";
            // Capitalize first letter
            label.textContent = category.charAt(0).toUpperCase() + category.slice(1);

            btn.appendChild(label);
            container.appendChild(btn);
        });
    }
});
