import { clicke } from "./ui.js"
import { Fetchplant } from "./api.js";
import { stockCritique, Updatekpis } from "./dashboard.js";
import { renderPlants } from "./render.js";
const plants = await Fetchplant()

if(plants) {
    Updatekpis(plants) 
    stockCritique(plants)
    renderPlants(plants)
}
clicke()

const search = document.getElementById("search")
const category = document.getElementById("filter-category")

function filterPlants() {
    const text = search.value.toLowerCase()
    const cat = category.value
    
    const result = plants.filter((p) =>
        (p.name.toLowerCase().includes(text) ||
         p.scientificName.toLowerCase().includes(text)) &&
        (cat === "" || p.category === cat)
    )

    renderPlants(result)
}

search.addEventListener("input", filterPlants)
category.addEventListener("change", filterPlants)
document.getElementById("filters").addEventListener("reset", () => {
     renderPlants(plants)
})
