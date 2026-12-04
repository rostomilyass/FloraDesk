
export async function Fetchplant() {
    const saved = localStorage.getItem("plants");
    if (saved) return JSON.parse(saved);
    try {
        
        const response = await fetch("./assets/data/plantes.json");

        if (!response.ok) {
            throw new Error(`Erreur HTTP : ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data.plants)) {
            throw new Error("Format JSON invalide : plants doit être un tableau.");
        }

        return data.plants;

    } catch (err) {
        console.error("Erreur de chargement des plantes :", err);
        throw err;
    }
}

    
export async function fetchGeocoding (ville){
    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&language=fr`)
    if(!response.ok)
        throw new Error(`HTTP ERROR ${response.status}`)
    const data = await response.json()
    if(!data.results)
        throw new Error("Ville introuvable")

    return [data.results[0].latitude, data.results[0].longitude]
}

export async function meteo (ville){
    
    try{
        const coordinates = await fetchGeocoding(ville);

        if (!coordinates) return;

        const [latitude, longitude] = coordinates;
        const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation,precipitation_probability`
        );
        if(!response.ok) throw new Error(`HTTP ERROR ${response.status}`)  
        const data = await response.json()   
        return data.current     
    }catch (err){
        console.error(err)
    }
}
