
import { renderPlants } from "./render.js";

export function initPlantFilters(plants) {

    const search = document.getElementById("search");
    const category = document.getElementById("filter-category");
    const sort = document.getElementById("sort");
    const filters = document.getElementById("filters");
    const aucunPlante = document.getElementById("plants-empty")
    if (!search || !category || !sort) return () => renderPlants(plants);

    function filterPlants() {

        const text = search.value.toLowerCase();
        const cat = category.value;

        const result = plants.filter((p) =>
            (p.name.toLowerCase().includes(text) ||
             p.scientificName.toLowerCase().includes(text)) &&
            (cat === "" || p.category === cat)
        );

        switch (sort.value) {

            case "name-asc":
                result.sort((a, b) => a.name.localeCompare(b.name, "fr"));
                break;

            case "name-desc":
                result.sort((a, b) => b.name.localeCompare(a.name, "fr"));
                break;

            case "price-asc":
                result.sort((a, b) => a.price - b.price);
                break;

            case "price-desc":
                result.sort((a, b) => b.price - a.price);
                break;

            case "quantity-asc":
                result.sort((a, b) => a.quantity - b.quantity);
                break;

            case "quantity-desc":
                result.sort((a, b) => b.quantity - a.quantity);
                break;
        }
        if (aucunPlante) {
            aucunPlante.hidden = result.length > 0;
        }
        renderPlants(result);
    }

    search.addEventListener("input", filterPlants);
    category.addEventListener("change", filterPlants);
    sort.addEventListener("change", filterPlants);

    filters?.addEventListener("reset", () => {
        setTimeout(filterPlants);
    });
    
    return filterPlants;
    
}
