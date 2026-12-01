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

if (search) {
    search.addEventListener("input", () => {
        const text = search.value.toLowerCase()
        const result = plants.filter((p) => p.name.toLowerCase().includes(text)|| p.scientificName.toLowerCase().includes(text))
        renderPlants(result)
    })
}

