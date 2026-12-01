export function renderPlants(plants) {
    const grid = document.getElementById("plants-grid");
    if (!grid) return;   // not on plantes.html

    grid.innerHTML = "";

    plants.forEach((p) => {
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
                </div>
            </li>`;
    });

    document.getElementById("results-count").textContent = `${plants.length} plantes affichées`;
}