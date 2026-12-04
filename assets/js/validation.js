const nameregex = /^[a-zA-ZÀ-ÿ ]{2,}$/
const quantityregex = /^[0-9]+$/
const priceregex = /^\d+(\.\d+)?$/
const imageregex = /^(https?:\/\/|assets\/)\S+$/
const categories = ["Plante d'intérieur","Aromatique","Arbre fruitier","Succulente","Plante ornementale"]
const exposures = ["Plein soleil","Mi-ombre","Ombre","Lumière indirecte"]
export function validateName(name){
    return nameregex.test(name.trim())
}
export function validateQuantity(quantity){
    return quantityregex.test(quantity.trim())
}
export function validatePrice(price){
    return  Number(price) > 0 && priceregex.test(price.trim())
}
export function validateImage(image){
    return image.trim() === "" || imageregex.test(image.trim())
}
export function validateCategory(category){
    return categories.includes(category)
}
export function validateExposure(exposure){
    return exposures.includes(exposure)
}