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
    const sort = document.getElementById("sort")
    function filterPlants() {
        const text = search.value.toLowerCase()
        const cat = category.value

        const result = plants.filter((p) =>
            (p.name.toLowerCase().includes(text) ||
             p.scientificName.toLowerCase().includes(text)) &&
            (cat === "" || p.category === cat)
        )
        switch (sort.value) {
            case "name-asc":
                result.sort((a, b) => a.name.localeCompare(b.name, "fr"))
                break
            case "name-desc":
                result.sort((a, b) => b.name.localeCompare(a.name, "fr"))
                break
            case "price-asc":
                result.sort((a, b) => a.price - b.price)
                break
            case "price-desc":
                result.sort((a, b) => b.price - a.price)
                break
            case "quantity-asc":
                result.sort((a, b) => a.quantity - b.quantity)
                break
            case "quantity-desc":
                result.sort((a, b) => b.quantity - a.quantity)
                break
        }
        renderPlants(result)
    }

    if (search && category && sort) {
        search.addEventListener("input", filterPlants)
        category.addEventListener("change", filterPlants)
        sort.addEventListener("change", filterPlants)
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
const cityForm = document.getElementById("city-form")
const cityInput = document.getElementById("city-input")
const weatherTemp2 = document.getElementById("weather-temp-2")
const weatherWind2 = document.getElementById("weather-wind-2")
const weatherRain2 = document.getElementById("weather-rain-2")
const weatherCity2 = document.getElementById("result-city-2")
if (weatherTemp2 && weatherWind2 && weatherRain2 && weatherCity2 && cityInput && cityForm) {
    cityForm.addEventListener('submit',async (e)=>{
        e.preventDefault();
        const city = cityInput.value.trim();
        if (!city) return;
        weatherCity2.textContent = city;
        const current2 = await meteo(city)
        if (current2) {

        weatherTemp2.textContent = `${current2.temperature_2m} °C`;
        weatherWind2.textContent = `${current2.wind_speed_10m} km/h`;
        weatherRain2.textContent = `${current2.precipitation} mm`;
        } else {
        weatherTemp2.textContent = "— °C";
        weatherWind2.textContent = "— km/h";
        weatherRain2.textContent = "— mm";
        weatherCity2.textContent = `Ville introuvable : ${city}`;
        }
    });

}