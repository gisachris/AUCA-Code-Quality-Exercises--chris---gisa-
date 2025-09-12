// Implement a JavaScript function to find the sum of all elements in an array recursively.

function numberRecursiveAdder(numberArray = []) {
    if (numberArray.length === 0 || !Array.isArray(numberArray)) return 0
    return numberArray[0] + numberRecursiveAdder(numberArray.slice(1))
}