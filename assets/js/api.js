export async function Fetchplant(){
    try{
        const response = await fetch('./assets/data/plantes.json')
        if(!response.ok)
            throw new Error(`HTTP ERROR ${response.status}`)
        const data = await response.json()
        return data.plants
    }
    catch (err){
        console.error(err)
    }
}
export async function fetchGeocoding (ville){
    try{
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&language=fr&countryCode=MA`)
        if(!response.ok)
            throw new Error(`HTTP ERROR ${response.status}`)
        const data = await response.json()
        const atitude = data.results[0].latitude;
        const longtitude = data.results[0].longitude;
       
        return [atitude,longtitude];
    }catch(erreur){
        console.error(erreur)
    }
}

export async function meteo (ville){
    
    try{
        const coordinates = await fetchGeocoding(ville);

        if (!coordinates) return;

        const [latitude, longitude] = coordinates;
        const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation`
        );
        if(!response.ok) throw new Error(`HTTP ERROR ${response.status}`)  
        const data = await response.json()
        console.log(data.current)   
        return data.current     
    }catch (err){
        console.error(err)
    }
}


