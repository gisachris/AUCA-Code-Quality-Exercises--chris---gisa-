// --Non Refactored Code--
function findEvenNumbers(numbers) {
    var evenNumbers = [];
    for (var i = 0; i < numbers.length; i++) {
        if (numbers[i] % 2 === 0) {
            evenNumbers.push(numbers[i]);
        }
    }
    return evenNumbers;
}
// --Refactored Code--
function findEvenNumbersRefactored(numbers = []) {
    if (!Array.isArray(numbers) || numbers.length === 0) return []
    return numbers.filter(num => num % 2 === 0)
}