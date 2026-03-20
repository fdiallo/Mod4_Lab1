//Task 1

function formatFullName(firstName, lastName) {
    if (!firstName || !lastName) {
        return "Invalid name input."
    }
    let fName = firstName.charAt(0).toUpperCase() + firstName.slice(1)
    let lName = lastName.charAt(0).toUpperCase() + lastName.slice(1)

    return `${lName}, ${fName}`
}

//Test function formatFullName
let firstName = "john"
let lastName = "doe"
console.log(formatFullName(firstName, lastName))


// Task 2
//Heleper function
function isNumericString(str) {
    if (typeof str != "string" || str === "") {
        return false
    }
    return !isNaN(Number(str)) && isFinite(Number(str));
}

function calculateTotalCost(price, quantity, taxRate) {
    if (isNumericString(price) || isNumericString(quantity)
        || isNumericString(taxRate)) {
        return "Invalid input."
    }
    let totalCost = (price * quantity) * (1 + taxRate)
    return totalCost
}

//Test function calculateTotalCost
let price = 30
let quantity = 10
let taxRate = 0.06
console.log(calculateTotalCost(price, quantity, taxRate))

//Task 3 
function checkEligibility(age, isEmployed) {
    if (age > 18 && isEmployed) {
        return "You're eligible!"
    } else if (age > 18) {
        return "You're conditionally eligible"
    } else {
        return "You're not eligible"
    }
}

//Test function checkEligibility
let age = 20, isEmployed = false
console.log(checkEligibility(age, isEmployed))

//Task 4
function calculateTotalCost(price, quantity, taxRate, discount = 0) {
    if (isNumericString(price) || isNumericString(quantity)
        || isNumericString(taxRate)) {
        return "Invalid input."
    }
    let totalCost = ((price * quantity) - discount) * (1 + taxRate)
    return totalCost
}

// Test function calculateTotalCost
let discount = 20
console.log(calculateTotalCost(price, quantity, taxRate, discount))