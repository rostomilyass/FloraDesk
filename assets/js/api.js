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