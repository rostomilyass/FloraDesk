const reference = document.getElementById("kpi-references");
const quantite = document.getElementById("kpi-quantity");
const valeur = document.getElementById("kpi-value");
const criticStock = document.getElementById("critical-empty");

export function Updatekpis(plants){
    if (!reference || !quantite || !valeur) return
    const totalRef = [...plants].filter(plant=>plant.quantity>0).length
        const totalSto = plants.reduce((acc , curr) => {
            return acc + curr.quantity
        },0)
        const totalInv = plants.reduce((acc , curr) => {
            return acc + (curr.quantity * curr.price)
        },0) 
    
    reference.textContent = totalRef
    quantite.textContent = totalSto
    valeur.textContent = `${totalInv} DH`
}
export function stockCritique(plants){
    if (!criticStock) return; 
            const critiques = plants.filter((e) => e.quantity <= 5);
            criticStock.textContent = critiques.length > 0
            ? `${critiques.length} plantes sont en état critique`
            : "Aucune plante en stock critique. Tout est sous contrôle.";
        
}