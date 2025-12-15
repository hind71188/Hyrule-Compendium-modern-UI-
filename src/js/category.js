import "./components/app-header.js";
import "./components/app-button.js";
import "./components/entry-card.js";

document.addEventListener("DOMContentLoaded", async () => {
    const params = new URLSearchParams(window.location.search);
    const category = params.get("category");

    if (!category) {
        document.getElementById("entries-list").innerHTML = "<p>No category selected.</p>";
        return;
    }

    const titleElement = document.getElementById("category-title");
    if (titleElement) {
        titleElement.textContent = category.charAt(0).toUpperCase() + category.slice(1);
    }

    try {
        const response = await fetch(`https://botw-compendium.herokuapp.com/api/v3/compendium/category/${category}`);
        if (!response.ok) throw new Error("Failed to fetch data");

        const json = await response.json();
        const entries = json.data;

        // Sort entries by id or name if desired, API usually returns a list
        // Let's sort by ID to have some order
        entries.sort((a, b) => a.id - b.id);

        const container = document.getElementById("entries-list");
        container.innerHTML = ""; // Clear loading or temp content

        entries.forEach(entry => {
            const card = document.createElement("entry-card");
            card.data = entry;
            container.appendChild(card);
        });

    } catch (error) {
        console.error("Error fetching data:", error);
        document.getElementById("entries-list").innerHTML = `<p>Error loading entries. Please try again.</p>`;
    }
});
