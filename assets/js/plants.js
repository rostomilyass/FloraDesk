import {
    validateName, validateQuantity, validatePrice,
    validateImage, validateCategory, validateExposure
} from "./validation.js";
import { Updatekpis, stockCritique } from "./dashboard.js";
import { initPlantFilters } from "./filters.js";
import { renderPlants } from "./render.js";

function showError(inputId, errorId, isOk, message) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);
    if (error) error.textContent = isOk ? "" : message;
    if (isOk) input.removeAttribute("aria-invalid");
    else input.setAttribute("aria-invalid", "true");
    return isOk;
}

function validateForm() {
    const v = (id) => document.getElementById(id).value;
    const results = [
        showError("plant-name", "name-error", validateName(v("plant-name")), "Le nom doit contenir au moins 2 lettres."),
        showError("plant-quantity", "quantity-error", validateQuantity(v("plant-quantity")), "La quantité doit être un entier positif ou nul."),
        showError("plant-price", "price-error", validatePrice(v("plant-price")), "Le prix doit être supérieur à 0."),
        showError("plant-image", "image-error", validateImage(v("plant-image")), "URL invalide (http ou https)."),
        showError("plant-category", null, validateCategory(v("plant-category")), ""),
        showError("plant-exposure", null, validateExposure(v("plant-exposure")), "")
    ];
    return results.every(Boolean);
}

export function initPlants(plants) {
    const form = document.getElementById("plant-form");
    const refreshList = initPlantFilters(plants);
    let editingId = null;

    const formTitle = document.getElementById("form-title");
    const submitBtn = document.getElementById("submit-btn");
    const addModeBtn = document.getElementById("add-mode-btn");

    function save() {
        localStorage.setItem("plants", JSON.stringify(plants));
    }

    function refreshAll() {
        Updatekpis(plants);
        stockCritique(plants);
        refreshList();
    }

    // Switches the form between "add" and "edit" display
    function setMode(mode) {
        const isEdit = mode === "edit";
        if (formTitle) formTitle.textContent = isEdit ? "Modifier la plante" : "Ajouter une plante";
        if (submitBtn) submitBtn.textContent = isEdit ? "Modifier la plante" : "Ajouter la plante";
        if (addModeBtn) {
            addModeBtn.classList.toggle("hidden", !isEdit);
            addModeBtn.classList.toggle("inline-flex", isEdit);
        }
    }

    function clearErrors() {
        if (!form) return;
        form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
        form.querySelectorAll("[id$='-error']").forEach((el) => (el.textContent = ""));
    }

    function resetToAddMode() {
        editingId = null;
        form?.reset();
        clearErrors();
        setMode("add");
    }

    // "+ Ajouter" button: leave edit mode
    addModeBtn?.addEventListener("click", resetToAddMode);

    form?.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        const data = {
            name: document.getElementById("plant-name").value.trim(),
            scientificName: document.getElementById("plant-scientific").value.trim(),
            category: document.getElementById("plant-category").value,
            exposure: document.getElementById("plant-exposure").value,
            quantity: Number(document.getElementById("plant-quantity").value),
            price: Number(document.getElementById("plant-price").value),
            image: document.getElementById("plant-image").value.trim()
        };

        if (editingId === null) {
            plants.push({ id: Date.now(), ...data });
        } else {
            const plant = plants.find((p) => String(p.id) === String(editingId));
            Object.assign(plant, data);
            editingId = null;
        }

        form.reset();
        setMode("add");
        refreshAll();
        save();
    });

    document.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-action]");
        if (!btn) return;

        const index = plants.findIndex((p) => String(p.id) === btn.dataset.id);
        if (index === -1) return;

        if (btn.dataset.action === "delete" && confirm("Supprimer cette plante ?")) {
            // If the plant being edited is deleted, go back to add mode
            if (String(editingId) === String(plants[index].id)) {
                resetToAddMode();
            }
            plants.splice(index, 1);
            refreshAll();
            save();
        }

        if (btn.dataset.action === "edit") {
            const p = plants[index];
            document.getElementById("plant-name").value = p.name ?? "";
            document.getElementById("plant-scientific").value = p.scientificName ?? "";
            document.getElementById("plant-category").value = p.category ?? "";
            document.getElementById("plant-exposure").value = p.exposure || "Plein soleil";
            document.getElementById("plant-quantity").value = p.quantity ?? "";
            document.getElementById("plant-price").value = p.price ?? "";
            document.getElementById("plant-image").value = p.image ?? "";
            editingId = p.id;
            clearErrors();
            setMode("edit");
            document.getElementById("plant-name").focus();
        }
    });

    setMode("add");
    refreshAll();
}
