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

