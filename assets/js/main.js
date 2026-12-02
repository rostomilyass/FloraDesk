import { clicke } from "./ui.js"
import { Fetchplant, meteo, fetchGeocoding } from "./api.js";
import { stockCritique, Updatekpis } from "./dashboard.js";
import { renderPlants } from "./render.js";
const plants = await Fetchplant()
clicke()
if (plants) {
    Updatekpis(plants)
    stockCritique(plants)
    renderPlants(plants)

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

    if (search && category) {
        search.addEventListener("input", filterPlants)
        category.addEventListener("change", filterPlants)
        document.getElementById("filters").addEventListener("reset", () => {
            setTimeout(() => renderPlants(plants))
        })
    }
}
const weatherTemp = document.getElementById("weather-temp")
const weatherWind = document.getElementById("weather-wind")
const weatherRain = document.getElementById("weather-rain")

if (weatherTemp && weatherWind && weatherRain) {
    const current = await meteo("safi")

    if (current) {
        weatherTemp.textContent = `${current.temperature_2m} °C`
        weatherWind.textContent = `${current.wind_speed_10m} km/h`
        weatherRain.textContent = `${current.precipitation} mm`
    }
}
