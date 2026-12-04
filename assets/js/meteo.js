
import { meteo } from "./api.js";

export async function initMeteo() {

    
    const weatherTemp = document.getElementById("weather-temp");
    const weatherWind = document.getElementById("weather-wind");
    const weatherRain = document.getElementById("weather-rain");
    
    if (weatherTemp && weatherWind && weatherRain) {

        const current = await meteo("safi");

        if (current) {
            weatherTemp.textContent = `${current.temperature_2m} °C`;
            weatherWind.textContent = `${current.wind_speed_10m} km/h`;
            weatherRain.textContent = `${current.precipitation_probability} %`;
        }
    }

    
    const cityForm = document.getElementById("city-form");
    const cityInput = document.getElementById("city-input");
    const advice = document.getElementById("weather-advice");
    const temp = document.getElementById("weather-temp-2");
    const wind = document.getElementById("weather-wind-2");
    const rain = document.getElementById("weather-rain-2");
    const cityName = document.getElementById("result-city-2");

    if (!cityForm || !cityInput || !temp || !wind || !rain || !cityName) return;

    cityForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const city = cityInput.value.trim();

        if (!city) return;

        cityName.textContent = city;

        const current = await meteo(city);

        if (current) {
            temp.textContent = `${current.temperature_2m} °C`;
            wind.textContent = `${current.wind_speed_10m} km/h`;
            rain.textContent = `${current.precipitation_probability} %`;
            const rainProbability = current.precipitation_probability;
            if (rainProbability <= 10) {
                advice.textContent = "Temps sec : vérifiez l'humidité du sol et maintenez un arrosage régulier selon les besoins des plantes.";
            }

            else if (rainProbability <= 30) {
                advice.textContent = "Faible risque de pluie : surveillez les prévisions et vérifiez l'humidité du substrat.";
            }

            else if (rainProbability <= 60) {
                advice.textContent = "Risque modéré : adaptez l'arrosage aux précipitations attendues et protégez les plantes sensibles.";
            }

            else if (rainProbability <= 80) {
                advice.textContent = "Risque élevé : réduisez l'arrosage extérieur et vérifiez les systèmes d'évacuation d'eau.";
            }

            else {
                advice.textContent = "Forte probabilité de pluie : protégez les plantes sensibles aux excès d'eau et vérifiez le drainage.";
            }

        } else {

            
            temp.textContent = "— °C";
            wind.textContent = "— km/h";
            rain.textContent = "— %";

            cityName.textContent = `Ville introuvable : ${city}`;
            advice.textContent = "Impossible de récupérer les prévisions météorologiques.";
        }
    });
}

