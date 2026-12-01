const reference = document.getElementById("kpi-references");
const quantite = document.getElementById("kpi-quantity");
const valeur = document.getElementById("kpi-value");
const criticStock = document.getElementById("critical-empty");

export function Updatekpis(plants){
    if (!reference || !quantite || !valeur) return
    const totalRef = plants.length
    let totalSto = 0
    let totalInv = 0
    for(const plant of plants){
        totalSto += plant.quantity
        totalInv += (plant.price * plant.quantity)
    }
    
    reference.textContent = totalRef
    quantite.textContent = totalSto
    valeur.textContent = `${totalInv} DH`
}

