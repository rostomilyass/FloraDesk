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




