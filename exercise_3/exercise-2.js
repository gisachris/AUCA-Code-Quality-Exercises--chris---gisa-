// Write a JavaScript function to check if a given number is prime or not.

function primeNumberChecker(number = 0) {
    if (number < 2) return false
    for (let i = 2; i <= Math.sqrt(number); i++) {
        if (number % i === 0) return false
    }
    return true
}