document.getElementById("recipeForm").addEventListener("submit", function (e) {
    e.preventDefault(); // Stop page reload

    const name = document.getElementById("recipeName").value.trim();
    const ingredients = document.getElementById("ingredients").value.trim();
    const steps = document.getElementById("steps").value.trim();

    if (!name || !ingredients || !steps) return;

    const recipeHTML = `
        <hr>
        <header>
            <h1>${name} 🍽️</h1>
        </header>
        <section>
            <h2>Ingredients</h2>
            <ul>
                ${ingredients.split(",").map(item => `<li>${item.trim()}</li>`).join("")}
            </ul>
        </section>
        <section>
            <h2>Steps</h2>
            <ol>
                ${steps.split(",").map(step => `<li>${step.trim()}</li>`).join("")}
            </ol>
        </section>
    `;

    document.getElementById("new-recipes").innerHTML += recipeHTML;

    // Clear the form
    document.getElementById("recipeForm").reset();
});
