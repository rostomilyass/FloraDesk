import {
    validateName, validateQuantity, validatePrice,
    validateImage, validateCategory, validateExposure
} from "./validation.js";
import { Updatekpis, stockCritique } from "./dashboard.js";
import { initPlantFilters } from "./filters.js";

function showError(inputId, errorId, isOk, message) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);

    if (isOk) {
        if (error) error.textContent = "";
        input.removeAttribute("aria-invalid");
    } else {
        if (error) error.textContent = message;
        input.setAttribute("aria-invalid", "true");
    }
    return isOk;
}

function validateForm() {
    const name = document.getElementById("plant-name").value;
    const quantity = document.getElementById("plant-quantity").value;
    const price = document.getElementById("plant-price").value;
    const image = document.getElementById("plant-image").value;
    const category = document.getElementById("plant-category").value;
    const exposure = document.getElementById("plant-exposure").value;

    const nameOk = showError("plant-name", "name-error", validateName(name), "Le nom doit contenir au moins 2 lettres.");
    const quantityOk = showError("plant-quantity", "quantity-error", validateQuantity(quantity), "La quantité doit être un entier positif ou nul.");
    const priceOk = showError("plant-price", "price-error", validatePrice(price), "Le prix doit être supérieur à 0.");
    const imageOk = showError("plant-image", "image-error", validateImage(image), "URL invalide (http ou https).");
    const categoryOk = showError("plant-category", null, validateCategory(category), "");
    const exposureOk = showError("plant-exposure", null, validateExposure(exposure), "");

    return nameOk && quantityOk && priceOk && imageOk && categoryOk && exposureOk;
}

function getFormData() {
    return {
        name: document.getElementById("plant-name").value.trim(),
        scientificName: document.getElementById("plant-scientific").value.trim(),
        category: document.getElementById("plant-category").value,
        exposure: document.getElementById("plant-exposure").value,
        quantity: Number(document.getElementById("plant-quantity").value),
        price: Number(document.getElementById("plant-price").value),
        image: document.getElementById("plant-image").value.trim()
    };
}

function fillForm(plant) {
    document.getElementById("plant-name").value = plant.name ?? "";
    document.getElementById("plant-scientific").value = plant.scientificName ?? "";
    document.getElementById("plant-category").value = plant.category ?? "";
    document.getElementById("plant-exposure").value = plant.exposition || "Plein soleil";
    document.getElementById("plant-quantity").value = plant.quantity ?? "";
    document.getElementById("plant-price").value = plant.price ?? "";
    document.getElementById("plant-image").value = plant.image ?? "";
}

function clearErrors() {
    document.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
    document.querySelectorAll("[id$='-error']").forEach((el) => (el.textContent = ""));
}

export function initPlants(plants) {
    const form = document.getElementById("plant-form");
    const formTitle = document.getElementById("form-title");
    const submitBtn = document.getElementById("submit-btn");
    const addModeBtn = document.getElementById("add-mode-btn");

    const refreshList = initPlantFilters(plants);
    let editingId = null; 

    function save() {
        localStorage.setItem("plants", JSON.stringify(plants));
    }

    function refreshAll() {
        Updatekpis(plants);
        stockCritique(plants);
        refreshList();
    }

    function setMode(mode) {
        if (!form) return; 
        if (mode === "edit") {
            formTitle.textContent = "Modifier la plante";
            submitBtn.textContent = "Modifier la plante";
            addModeBtn.classList.remove("hidden");
            
        } else {
            formTitle.textContent = "Ajouter une plante";
            submitBtn.textContent = "Ajouter la plante";
            addModeBtn.classList.add("hidden");
           
        }
    }

    function resetToAddMode() {
        editingId = null;
        form.reset();
        clearErrors();
        setMode("add");
    }

    function addPlant() {
        plants.push({ id: Date.now(), ...getFormData() });
    }

    function startEdit(plant) {
        fillForm(plant);
        editingId = plant.id;
        clearErrors();
        setMode("edit");
        document.getElementById("plant-name").focus();
    }

    function updatePlant() {
        const plant = plants.find((p) => String(p.id) === String(editingId));
        Object.assign(plant, getFormData());
        editingId = null;
    }

    function deletePlant(index) {
        if (!confirm("Supprimer cette plante ?")) return;

        if (String(editingId) === String(plants[index].id)) {
            resetToAddMode();
        }
        plants.splice(index, 1);
        refreshAll();
        save();
    }

    if (form) {
        addModeBtn.addEventListener("click", resetToAddMode);

        form.addEventListener("submit", (e) => {
            e.preventDefault();
            if (!validateForm()) return;

            if (editingId === null) {
                addPlant();
            } else {
                updatePlant();
            }

            form.reset();
            setMode("add");
            refreshAll();
            save();
        });
    }

    document.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-action]");
        if (!btn) return;

        const index = plants.findIndex((p) => String(p.id) === btn.dataset.id);
        if (index === -1) return;

        if (btn.dataset.action === "delete") deletePlant(index);
        if (btn.dataset.action === "edit") startEdit(plants[index]);
    });

    setMode("add");
    refreshAll();
}
