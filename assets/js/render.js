export function renderPlants(plants) {
    const grid = document.getElementById("plants-grid");
    if (!grid) return;  

    grid.innerHTML = "";

    plants.forEach((p) => {
        if(p.quantity>5){
            grid.innerHTML += `
                <li class="flex flex-col overflow-hidden rounded-xs border border-ink bg-paper">
                    <img src="${p.image}" alt="${p.name}" class="h-28 w-full object-cover">
                    <div class="flex flex-col gap-2 p-4">
                        <h3 class="font-display text-xl">${p.name}</h3>
                        <p class="text-sm text-moss">${p.scientificName}</p>
                        <p class="self-start rounded-full border border-ink px-3 py-0.5 text-xs font-bold">${p.category}</p>
                        <p class="flex justify-between font-semibold">
                            <span>${p.quantity} unités</span>
                            <span>${p.price} DH</span>
                        </p>
                        <div class="mt-2 flex gap-2">
                            <button type="button" data-id="${p.id}" data-action="edit" class="min-h-11 flex-1 rounded-xs border border-ink text-sm font-semibold hover:bg-forest hover:text-paper focus-visible:outline-2 focus-visible:outline-seed">Modifier</button>
                            <button type="button" data-id="${p.id}" data-action="delete" class="min-h-11 flex-1 rounded-xs border border-alert text-sm font-semibold text-alert hover:bg-alert hover:text-white focus-visible:outline-2 focus-visible:outline-seed">Supprimer</button>
                        </div>
                    </div>
                </li>`;
        }else{  
        grid.innerHTML += `
                <li class="flex flex-col overflow-hidden rounded-xs border border-ink bg-paper">
                    <img src="${p.image}" alt="${p.name}" class="h-28 w-full object-cover">
                    <div class="flex flex-col gap-2 p-4">
                        <h3 class="font-display text-xl">${p.name}</h3>
                        <p class="text-sm text-moss">${p.scientificName}</p>
                        <div class="flex flex-row gap-6">
                            <p class="self-start rounded-full border border-ink px-3 py-0.5 text-xs font-bold">${p.category}</p>
                            <p class="self-start rounded-full bg-alert px-3 py-1 text-xs font-bold text-white">Stock critique</p>
                        </div>
                        <p class="flex justify-between font-semibold">
                            <span>${p.quantity} unités</span>
                            <span>${p.price} DH</span>
                        </p>
                        <div class="mt-2 flex gap-2">
                            <button type="button" data-action="edit" data-id="${p.id}" class="min-h-11 flex-1 rounded-xs border border-ink text-sm font-semibold hover:bg-forest hover:text-paper focus-visible:outline-2 focus-visible:outline-seed">Modifier</button>
                            <button type="button" data-action="delete" data-id="${p.id}" class="min-h-11  flex-1 rounded-xs border border-alert text-sm font-semibold text-alert hover:bg-alert hover:text-white focus-visible:outline-2 focus-visible:outline-seed">Supprimer</button>
                        </div>
                    </div>
                </li>`;
        }    
    });

    document.getElementById("results-count").textContent = `${plants.length} plantes affichées`;
}
